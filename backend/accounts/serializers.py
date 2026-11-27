from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from django.contrib.auth.models import Group
from rest_framework import serializers

from learners.models import LearnerProfile

from .models import User


class LearnerProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = LearnerProfile
        fields = "__all__"
        read_only_fields = ("id", "user", "email", "created_at", "updated_at")


class AccountSerializer(serializers.ModelSerializer):
    roles = serializers.SerializerMethodField()
    learner_profile = LearnerProfileSerializer(read_only=True)

    class Meta:
        model = User
        fields = ("id", "email", "first_name", "last_name", "roles", "learner_profile")

    def get_roles(self, user):
        return list(user.groups.order_by("name").values_list("name", flat=True))


class LearnerRegistrationSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, trim_whitespace=False)
    password_confirm = serializers.CharField(write_only=True, trim_whitespace=False)
    profile = LearnerProfileSerializer()

    def validate_email(self, value):
        normalized_email = value.strip().lower()
        if User.objects.filter(email__iexact=normalized_email).exists():
            raise serializers.ValidationError("An account with this email already exists.")
        return normalized_email

    def validate(self, attrs):
        if attrs["password"] != attrs["password_confirm"]:
            raise serializers.ValidationError({"password_confirm": "Passwords do not match."})

        profile_data = attrs["profile"]
        prospective_user = User(
            email=attrs["email"],
            first_name=profile_data["first_name"],
            last_name=profile_data["last_name"],
        )
        try:
            validate_password(attrs["password"], user=prospective_user)
        except DjangoValidationError as exc:
            raise serializers.ValidationError({"password": list(exc.messages)}) from exc

        # Model.clean() contains cross-field QCTO/POPIA rules. DRF validates
        # individual field choices, but does not call Model.full_clean().
        profile = LearnerProfile(email=attrs["email"], **profile_data)
        try:
            profile.full_clean(exclude=("user",))
        except DjangoValidationError as exc:
            raise serializers.ValidationError({"profile": exc.message_dict}) from exc

        return attrs

    @transaction.atomic
    def create(self, validated_data):
        profile_data = validated_data.pop("profile")
        validated_data.pop("password_confirm")
        password = validated_data.pop("password")
        email = validated_data["email"]

        user = User.objects.create_user(
            email=email,
            password=password,
            first_name=profile_data["first_name"],
            last_name=profile_data["last_name"],
        )

        learner_role, _ = Group.objects.get_or_create(name="Learner")
        user.groups.add(learner_role)

        profile = LearnerProfile(user=user, email=email, **profile_data)
        profile.full_clean()
        profile.save()
        return user

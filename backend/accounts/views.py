from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle
from rest_framework.views import APIView
from rest_framework import status
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from .models import User
from .serializers import AccountSerializer, LearnerRegistrationSerializer


class LearnerRegistrationView(APIView):
    permission_classes = [AllowAny]
    throttle_classes = [AnonRateThrottle]

    def post(self, request):
        serializer = LearnerRegistrationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()

        refresh = RefreshToken.for_user(user)
        return Response(
            {
                "user": AccountSerializer(user).data,
                "refresh": str(refresh),
                "access": str(refresh.access_token),
            },
            status=status.HTTP_201_CREATED,
        )


class EmailTokenObtainPairSerializer(TokenObtainPairSerializer):
    """Use the configured custom user's email USERNAME_FIELD for sign-in."""

    def validate(self, attrs):
        attrs[User.USERNAME_FIELD] = attrs[User.USERNAME_FIELD].strip().lower()
        return super().validate(attrs)


class EmailTokenObtainPairView(TokenObtainPairView):
    serializer_class = EmailTokenObtainPairSerializer
    throttle_classes = [AnonRateThrottle]


class ThrottledTokenRefreshView(TokenRefreshView):
    throttle_classes = [AnonRateThrottle]


class CurrentAccountView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(AccountSerializer(request.user).data)


class LearnerSummaryView(APIView):
    """Return only the signed-in user's display name and optional avatar URL."""

    permission_classes = [IsAuthenticated]

    def get(self, request):
        profile = getattr(request.user, "learner_profile", None)
        first_name = profile.first_name if profile else request.user.first_name
        last_name = profile.last_name if profile else request.user.last_name
        profile_picture = profile.profile_picture if profile and profile.profile_picture else None
        return Response(
            {
                "first_name": first_name,
                "profile_picture": profile_picture,
            }
        )

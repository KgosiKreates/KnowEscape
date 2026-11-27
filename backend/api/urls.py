from django.urls import path

from accounts.views import (
    CurrentAccountView,
    EmailTokenObtainPairView,
    LearnerRegistrationView,
    ThrottledTokenRefreshView,
)

from .views import LeisaExportView, HeartbeatView

urlpatterns = [
    path("accounts/register/", LearnerRegistrationView.as_view(), name="learner-register"),
    path("accounts/token/", EmailTokenObtainPairView.as_view(), name="token-obtain-pair"),
    path("accounts/token/refresh/", ThrottledTokenRefreshView.as_view(), name="token-refresh"),
    path("accounts/me/", CurrentAccountView.as_view(), name="current-account"),
    path("exports/leisa/", LeisaExportView.as_view(), name="leisa-export"),
    path("heartbeat/", HeartbeatView.as_view(), name="heartbeat"),
]

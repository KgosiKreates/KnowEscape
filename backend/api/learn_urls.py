"""Dedicated URL configuration for Knowescape Learn API requests."""

from django.urls import path

from accounts.views import (
    CurrentAccountView,
    EmailTokenObtainPairView,
    LearnerRegistrationView,
    LearnerSummaryView,
    ThrottledTokenRefreshView,
)

app_name = "learn"

urlpatterns = [
    path("register/", LearnerRegistrationView.as_view(), name="register"),
    path("login/", EmailTokenObtainPairView.as_view(), name="login"),
    path("token/refresh/", ThrottledTokenRefreshView.as_view(), name="token-refresh"),
    path("me/", CurrentAccountView.as_view(), name="current-account"),
    path("me/summary/", LearnerSummaryView.as_view(), name="current-account-summary"),
]

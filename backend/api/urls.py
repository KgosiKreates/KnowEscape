from django.urls import path

from .views import LeisaExportView, HeartbeatView

urlpatterns = [
    path("exports/leisa/", LeisaExportView.as_view(), name="leisa-export"),
    path("heartbeat/", HeartbeatView.as_view())   
]
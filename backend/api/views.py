from django.http import HttpResponse
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny
from django.db import connection
from learners.services.leisa_export import LeisaExportError, generate_leisa_workbook

from .permissions import IsSDPAdministrator


class LeisaExportView(APIView):
    permission_classes = [IsSDPAdministrator]

    def post(self, request):
        try:
            filename, buffer = generate_leisa_workbook()
        except LeisaExportError as exc:
            return Response(
                {
                    "detail": "Some enrolments failed validation and were not exported.",
                    "errors": exc.errors,
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        response = HttpResponse(
            buffer.getvalue(),
            content_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        )
        response["Content-Disposition"] = f'attachment; filename="{filename}"'
        return response


class HeartbeatView(APIView):

    permission_classes = [AllowAny]

    def get(self, request):

        try:
            with connection.cursor() as cursor:
                cursor.execute("SELECT 1")

            return Response(
                {
                    "detail": "Database Alive",
                },
                status=status.HTTP_200_OK,
            )
        except Exception as exc:
            return Response(
                {
                    "detail": "Failed to reach the database. Check credentials or probe Supabase Directly",
                    "errors": str(exc),
                },
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )
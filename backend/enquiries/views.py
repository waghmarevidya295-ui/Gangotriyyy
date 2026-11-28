from rest_framework import viewsets
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.permissions import IsAdminUser, AllowAny

from django.contrib.auth import authenticate
from django.core.mail import send_mail

from rest_framework_simplejwt.tokens import RefreshToken

from .models import Enquiry
from .serializers import PublicEnquirySerializer, AdminEnquirySerializer


class EnquiryViewSet(viewsets.ModelViewSet):
    queryset = Enquiry.objects.all().order_by("-created_at")

    def get_serializer_class(self):
        if self.request.method == "POST":
            return PublicEnquirySerializer

        return AdminEnquirySerializer

    def get_permissions(self):
        if self.request.method == "POST":
            return [AllowAny()]

        return [IsAdminUser()]

    def perform_create(self, serializer):

        enquiry = serializer.save()

        subject = f"New Enquiry - {enquiry.name}"

        message = f"""
New customer enquiry received from Gangotri Nursery website.

Customer Name: {enquiry.name}
Phone: {enquiry.phone}
Email: {enquiry.email}

Service: {enquiry.service}

Project Location:
{enquiry.location}

Project Details:
{enquiry.project_details}

Status: {enquiry.status}

Please contact the customer as soon as possible.
"""

        try:
            send_mail(
                subject,
                message,
                "gangotrinursery84@gmail.com",
                ["gangotrinursery84@gmail.com"],
                fail_silently=False,
            )
        except Exception as e:
            print("Email sending failed:", e)


@api_view(["GET"])
def enquiry_dashboard(request):

    if not request.user.is_authenticated or not request.user.is_staff:
        return Response(
            {"error": "Admin login required."},
            status=401
        )

    total = Enquiry.objects.count()
    new = Enquiry.objects.filter(status="New").count()
    contacted = Enquiry.objects.filter(status="Contacted").count()
    site_visit = Enquiry.objects.filter(status="Site Visit").count()
    quotation = Enquiry.objects.filter(status="Quotation Sent").count()
    completed = Enquiry.objects.filter(status="Completed").count()

    return Response({
        "total": total,
        "new": new,
        "contacted": contacted,
        "site_visit": site_visit,
        "quotation_sent": quotation,
        "completed": completed,
    })


@api_view(["POST"])
def admin_login(request):

    username = request.data.get("username")
    password = request.data.get("password")

    user = authenticate(
        username=username,
        password=password
    )

    if user is not None and user.is_staff:

        refresh = RefreshToken.for_user(user)

        return Response({
            "success": True,
            "message": "Admin login successful",
            "username": user.username,
            "access": str(refresh.access_token),
            "refresh": str(refresh),
        })

    return Response({
        "success": False,
        "error": "Invalid admin username or password."
    }, status=401)
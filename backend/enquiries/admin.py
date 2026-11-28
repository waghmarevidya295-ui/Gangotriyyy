from django.contrib import admin
from .models import Enquiry


@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "name",
        "phone",
        "service",
        "location",
        "status",
        "created_at",
    )

    list_filter = (
        "status",
        "service",
        "created_at",
    )

    search_fields = (
        "name",
        "phone",
        "email",
        "project_details",
        "location",
    )

    ordering = ("-created_at",)

    list_editable = ("status",)
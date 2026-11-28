from django.contrib import admin
from .models import Department, Complaint


@admin.register(Department)
class DepartmentAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "description")


@admin.register(Complaint)
class ComplaintAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "title",
        "department",
        "location",
        "status",
        "created_at",
    )

    list_filter = ("status", "department")
    search_fields = ("title", "description", "location")
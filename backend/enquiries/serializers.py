from rest_framework import serializers
from .models import Enquiry


class PublicEnquirySerializer(serializers.ModelSerializer):

    class Meta:
        model = Enquiry
        fields = [
            "id",
            "name",
            "phone",
            "email",
            "service",
            "project_details",
            "location",
            "created_at",
        ]

        read_only_fields = [
            "id",
            "created_at",
        ]


class AdminEnquirySerializer(serializers.ModelSerializer):

    class Meta:
        model = Enquiry
        fields = "__all__"

        read_only_fields = [
            "id",
            "created_at",
            "updated_at",
        ]
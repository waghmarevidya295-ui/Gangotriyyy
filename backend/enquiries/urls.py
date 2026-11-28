from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    EnquiryViewSet,
    enquiry_dashboard,
    admin_login,
)


router = DefaultRouter()

router.register(
    "enquiries",
    EnquiryViewSet,
    basename="enquiry"
)


urlpatterns = [

    path(
        "",
        include(router.urls)
    ),

    path(
        "dashboard/",
        enquiry_dashboard
    ),

    path(
        "admin/login/",
        admin_login
    ),

]
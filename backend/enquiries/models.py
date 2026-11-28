from django.db import models


class Enquiry(models.Model):

    STATUS_CHOICES = [
        ("New", "New"),
        ("Contacted", "Contacted"),
        ("Site Visit", "Site Visit"),
        ("Quotation Sent", "Quotation Sent"),
        ("Completed", "Completed"),
        ("Cancelled", "Cancelled"),
    ]

    SERVICE_CHOICES = [
        ("Landscape Design", "Landscape Design"),
        ("Lawn Development", "Lawn Development"),
        ("Plantation & Greenery", "Plantation & Greenery"),
        ("Irrigation Systems", "Irrigation Systems"),
        ("Garden Lighting", "Garden Lighting"),
        ("Hardscape & Structures", "Hardscape & Structures"),
        ("EPDM Work", "EPDM Work"),
        ("Artificial Grass Work", "Artificial Grass Work"),
        ("Podium Garden Development", "Podium Garden Development"),
    ]

    name = models.CharField(max_length=100)
    phone = models.CharField(max_length=15)
    email = models.EmailField(blank=True)
    service = models.CharField(
        max_length=100,
        choices=SERVICE_CHOICES
    )
    project_details = models.TextField()
    location = models.CharField(max_length=255, blank=True)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="New"
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name} - {self.service}"
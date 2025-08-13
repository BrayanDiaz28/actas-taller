from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    ROLE_CHOICES = [
        ('admin', 'Administrador'),
        ('base_user', 'Usuario Base'),
    ]
    
    role = models.CharField(max_length=10, choices=ROLE_CHOICES, default='base_user')

    def __str__(self):
        return self.username
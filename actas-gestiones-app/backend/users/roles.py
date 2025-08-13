from django.utils.translation import gettext_lazy as _

class Role:
    ADMIN = 'admin'
    BASE_USER = 'base_user'

    ROLE_CHOICES = [
        (ADMIN, _('Administrator')),
        (BASE_USER, _('Base User')),
    ]

def is_admin(user):
    return user.role == Role.ADMIN

def is_base_user(user):
    return user.role == Role.BASE_USER
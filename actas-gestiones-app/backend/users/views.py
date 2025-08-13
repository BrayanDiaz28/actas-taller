from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from .models import User
from .serializers import UserSerializer
from .roles import AdminRole, BaseUserRole

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == AdminRole:
            return User.objects.all()
        elif user.role == BaseUserRole:
            return User.objects.filter(id=user.id)
        return User.objects.none()  # No access for other roles

    def perform_create(self, serializer):
        serializer.save()  # Additional logic can be added here if needed

    def perform_update(self, serializer):
        serializer.save()  # Additional logic can be added here if needed

    def perform_destroy(self, instance):
        instance.delete()  # Additional logic can be added here if needed
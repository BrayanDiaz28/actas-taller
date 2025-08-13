from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from .models import Acta, Gestion
from .serializers import ActaSerializer, GestionSerializer
from .permissions import IsAdminOrReadOnly

class ActaViewSet(viewsets.ModelViewSet):
    queryset = Acta.objects.all()
    serializer_class = ActaSerializer
    permission_classes = [IsAuthenticated, IsAdminOrReadOnly]

class GestionViewSet(viewsets.ModelViewSet):
    queryset = Gestion.objects.all()
    serializer_class = GestionSerializer
    permission_classes = [IsAuthenticated, IsAdminOrReadOnly]
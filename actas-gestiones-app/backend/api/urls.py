from django.urls import path
from .views import ActaListView, ActaDetailView, GestionListView, GestionDetailView

urlpatterns = [
    path('actas/', ActaListView.as_view(), name='acta-list'),
    path('actas/<int:pk>/', ActaDetailView.as_view(), name='acta-detail'),
    path('gestiones/', GestionListView.as_view(), name='gestion-list'),
    path('gestiones/<int:pk>/', GestionDetailView.as_view(), name='gestion-detail'),
]
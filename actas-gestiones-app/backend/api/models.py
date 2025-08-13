from django.db import models
from django.contrib.auth.models import User


class Acta(models.Model):
    titulo = models.CharField(max_length=255)
    fecha = models.DateField()
    asistentes = models.TextField()

    def __str__(self):
        return self.titulo


class Compromiso(models.Model):
    acta = models.ForeignKey(
        Acta,
        related_name='compromisos',
        on_delete=models.CASCADE
    )
    descripcion = models.TextField()
    fecha_cumplimiento = models.DateTimeField()
    asignado_a = models.ForeignKey(
        User,
        on_delete=models.CASCADE
    )

    def __str__(self):
        return f"Compromiso del acta: {self.acta.titulo}"


class Accion(models.Model):
    compromiso = models.ForeignKey(
        Compromiso,
        related_name='acciones',
        on_delete=models.CASCADE
    )
    descripcion = models.TextField()

    def __str__(self):
        return f"Acción del compromiso en acta: {self.compromiso.acta.titulo}"

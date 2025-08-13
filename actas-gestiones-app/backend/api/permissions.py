from rest_framework.permissions import BasePermission

class IsAdminUser(BasePermission):
    """
    Permiso que permite el acceso solo a los usuarios administradores.
    """

    def has_permission(self, request, view):
        return request.user and request.user.is_staff

class IsOwnerOrReadOnly(BasePermission):
    """
    Permiso que permite a los propietarios de un objeto modificarlo,
    mientras que los demás solo pueden leer.
    """

    def has_object_permission(self, request, view, obj):
        if request.method in ['GET', 'HEAD', 'OPTIONS']:
            return True
        return obj.owner == request.user

class IsAuthenticated(BasePermission):
    """
    Permiso que permite el acceso solo a usuarios autenticados.
    """

    def has_permission(self, request, view):
        return request.user.is_authenticated
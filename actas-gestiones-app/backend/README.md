# Actas y Gestiones App

Este proyecto es una aplicación web que gestiona actas, compromisos y gestiones, utilizando Django como backend y React como frontend. La aplicación incluye autenticación por rol, protección de archivos y consume una API propia.

## Estructura del Proyecto

El proyecto está dividido en dos partes principales: el backend y el frontend.

### Backend

El backend está construido con Django y se encarga de manejar la lógica de negocio, la autenticación de usuarios y la gestión de datos. La estructura del backend es la siguiente:

- **manage.py**: Script de gestión de Django.
- **actas_gestiones/**: Contiene la configuración del proyecto Django.
  - **settings.py**: Configuración del proyecto, incluyendo la base de datos y aplicaciones instaladas.
  - **urls.py**: Rutas principales del proyecto.
  - **wsgi.py**: Punto de entrada para servidores WSGI.
- **api/**: Módulo que gestiona las actas y gestiones.
  - **models.py**: Definición de modelos de datos.
  - **views.py**: Vistas que manejan las solicitudes HTTP.
  - **serializers.py**: Serializadores para transformar modelos en JSON.
  - **urls.py**: Rutas específicas para la API.
  - **permissions.py**: Clases de permisos basadas en roles de usuario.
- **users/**: Módulo que gestiona la autenticación de usuarios.
  - **models.py**: Modelo de usuario y roles.
  - **views.py**: Vistas para la gestión de usuarios.
  - **serializers.py**: Serializadores para el modelo de usuario.
  - **urls.py**: Rutas específicas para la gestión de usuarios.
  - **roles.py**: Funciones y constantes relacionadas con los roles de usuario.

### Frontend

El frontend está construido con React y proporciona la interfaz de usuario. La estructura del frontend es la siguiente:

- **src/**: Contiene los componentes y la lógica de la aplicación.
  - **App.tsx**: Componente principal que configura las rutas.
  - **index.tsx**: Punto de entrada de la aplicación.
  - **components/**: Componentes de la aplicación.
    - **Auth/**: Componente de autenticación.
    - **Actas/**: Componente para gestionar actas.
    - **Compromisos/**: Componente para gestionar compromisos.
    - **Gestiones/**: Componente para gestionar gestiones.
    - **ProtectedFile.tsx**: Lógica para proteger el acceso a archivos.
  - **api/**: Configuración del cliente API.
  - **types/**: Definición de tipos TypeScript.
- **package.json**: Configuración de npm para el frontend.
- **tsconfig.json**: Configuración de TypeScript para el frontend.

## Instalación

Para instalar y ejecutar el proyecto, sigue estos pasos:

1. Clona el repositorio.
2. Navega al directorio `backend` y ejecuta:
   ```
   pip install -r requirements.txt
   python manage.py migrate
   python manage.py runserver
   ```
3. Navega al directorio `frontend` y ejecuta:
   ```
   npm install
   npm start
   ```

## Contribuciones

Las contribuciones son bienvenidas. Si deseas contribuir, por favor abre un issue o un pull request.

## Licencia

Este proyecto está bajo la Licencia MIT.
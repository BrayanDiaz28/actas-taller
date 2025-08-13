# Actas y Gestiones App

Este proyecto es una aplicación web que gestiona actas, compromisos y gestiones, utilizando Django para el backend y React para el frontend. La aplicación incluye autenticación por rol, protección de archivos y consume una API propia.

## Estructura del Proyecto

El proyecto está dividido en dos partes principales: el backend y el frontend.

### Backend

El backend está construido con Django y se encarga de manejar la lógica del servidor, la base de datos y la autenticación de usuarios. La estructura del backend es la siguiente:

- `manage.py`: Script de gestión de Django.
- `actas_gestiones/`: Contiene la configuración del proyecto Django.
- `api/`: Maneja las actas y gestiones, incluyendo modelos, vistas, serializadores y permisos.
- `users/`: Maneja la gestión de usuarios y roles.

### Frontend

El frontend está construido con React y se encarga de la interfaz de usuario. La estructura del frontend es la siguiente:

- `src/`: Contiene los componentes de la aplicación, la configuración del cliente API y los tipos de TypeScript.
- `package.json`: Configuración de npm para el frontend.
- `tsconfig.json`: Configuración de TypeScript para el frontend.

## Instalación

Para instalar y ejecutar el proyecto, sigue estos pasos:

1. Clona el repositorio:
   ```
   git clone <URL_DEL_REPOSITORIO>
   cd actas-gestiones-app
   ```

2. Configura el backend:
   - Navega a la carpeta `backend` y crea un entorno virtual:
     ```
     cd backend
     python -m venv venv
     source venv/bin/activate  # En Windows usa `venv\Scripts\activate`
     ```
   - Instala las dependencias:
     ```
     pip install -r requirements.txt
     ```
   - Realiza las migraciones:
     ```
     python manage.py migrate
     ```
   - Inicia el servidor:
     ```
     python manage.py runserver
     ```

3. Configura el frontend:
   - Navega a la carpeta `frontend`:
     ```
     cd ../frontend
     ```
   - Instala las dependencias:
     ```
     npm install
     ```
   - Inicia la aplicación:
     ```
     npm start
     ```

## Uso

Una vez que el backend y el frontend estén en funcionamiento, podrás acceder a la aplicación a través de tu navegador en `http://localhost:3000`. Desde allí, podrás gestionar actas, compromisos y gestiones, así como autenticarte según tu rol.

## Contribuciones

Las contribuciones son bienvenidas. Si deseas contribuir, por favor abre un issue o envía un pull request.

## Licencia

Este proyecto está bajo la Licencia MIT.
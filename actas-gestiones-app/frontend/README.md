# Actas y Gestiones App - Frontend

Este proyecto es una aplicación web construida con React que gestiona actas, compromisos y gestiones. La aplicación incluye autenticación por rol y protección de archivos, asegurando que solo los usuarios autorizados puedan acceder a ciertas funcionalidades.

## Estructura del Proyecto

- **src/**: Contiene el código fuente de la aplicación.
  - **components/**: Componentes reutilizables de la aplicación.
    - **Auth/**: Componentes relacionados con la autenticación.
    - **Actas/**: Componentes para la gestión de actas.
    - **Compromisos/**: Componentes para la gestión de compromisos.
    - **Gestiones/**: Componentes para la gestión de gestiones.
  - **api/**: Configuración del cliente API para interactuar con el backend.
  - **types/**: Definiciones de tipos TypeScript utilizados en la aplicación.
  
## Instalación

1. Clona el repositorio:
   ```
   git clone <URL_DEL_REPOSITORIO>
   ```
2. Navega al directorio del frontend:
   ```
   cd frontend
   ```
3. Instala las dependencias:
   ```
   npm install
   ```

## Ejecución

Para iniciar la aplicación en modo desarrollo, ejecuta:
```
npm start
```
Esto abrirá la aplicación en `http://localhost:3000`.

## Autenticación

La aplicación utiliza un sistema de autenticación basado en roles. Asegúrate de tener las credenciales adecuadas para acceder a las diferentes funcionalidades.

## API

La aplicación se comunica con un backend construido en Django. Asegúrate de que el backend esté en funcionamiento y accesible para que la aplicación funcione correctamente.

## Contribuciones

Las contribuciones son bienvenidas. Si deseas contribuir, por favor abre un issue o envía un pull request.

## Licencia

Este proyecto está bajo la Licencia MIT.
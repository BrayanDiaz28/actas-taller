import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'http://localhost:8000/api/', // Cambiar según la URL de tu backend
    timeout: 1000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor para agregar el token de autenticación en las solicitudes
apiClient.interceptors.request.use(config => {
    const token = localStorage.getItem('token'); // Suponiendo que el token se almacena en localStorage
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, error => {
    return Promise.reject(error);
});

// Función para manejar respuestas de error
apiClient.interceptors.response.use(response => {
    return response;
}, error => {
    if (error.response && error.response.status === 401) {
        // Manejar el caso de no autorizado (401)
        console.error('No autorizado, redirigiendo al login...');
        // Aquí puedes redirigir al usuario a la página de login
    }
    return Promise.reject(error);
});

export default apiClient;
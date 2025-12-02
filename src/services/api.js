import axios from 'axios'

// AQUI VA LA API DE NUESTRO BACKEND
const API_URL = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    }
});


export const loginUsuario = async (email, password) => {
    try {
        const response = await api.post('/auth/login', { email, password});
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const registrarUsuario = async (datosUsuario) => {
    try {
        const response = await api.post('/auth/register', datosUsuario);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export default api;
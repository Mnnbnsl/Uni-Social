import api from './api.js';

/**
 * Sends a login request to the backend.
 * @param {string} email
 * @param {string} password
 * @returns {Promise<Object>} The response data (e.g., { token, user })
 */
export const login = async (email, password) => {
    const response = await api.post('/users/login', { email, password });
    return response.data;
}

/**
 * Sends a registration request to the backend.
 * @param {string} name
 * @param {string} email
 * @param {string} password
 * @returns {Promise<Object>} The response data (e.g., { token, user })
 */
export const register = async (name, email, password) => {
    const response = await api.post('/users/register', { name, email, password });
    return response.data;
};

/**
 * Fetches the user's profile from the backend.
 * The 'api' instance will automatically add the auth token.
 * @returns {Promise<Object>} The response data (e.g., { user: {...} })
 */
export const getProfile = async () => {
    const response = await api.get('/users/profile');
    return response.data;
};
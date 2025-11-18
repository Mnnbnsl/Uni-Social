import React, { useState, useEffect } from 'react';
import { AuthContext } from './AuthContext';
import * as authService from '../services/authService.js';

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token') || null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const checkUser = async () => {
            if (token) {
                try {
                    const data = await authService.getProfile();
                    setUser(data.user);
                } catch (error) {
                    console.error('Token validation failed : ', error);
                    setToken(null);
                    localStorage.removeItem('token');
                }
            }
            setIsLoading(false);
        };
        checkUser();
    }, [token]);

    const login = async (email, password) => {
        const data = await authService.login(email, password);
        setToken(data.token);
        setUser(data.user);
        localStorage.setItem('token', data.token);
    };

    const register = async (name, email, password) => {
        const data = await authService.register(name, email, password);
        setToken(data.token);
        setUser(data.user);
        localStorage.setItem('token', data.token);
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('token');
    }

    return (
        <AuthContext.Provider value={{ user, token, isLoading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

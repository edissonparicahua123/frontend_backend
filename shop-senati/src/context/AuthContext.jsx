import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { getToken, setToken, removeToken, setUser as saveUser, getUser } from '../utils/auth';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setTokenState] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    // Verificar token al cargar la aplicación
    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        const storedToken = getToken();
        const storedUser = getUser();

        if (!storedToken) {
            setLoading(false);
            return;
        }

        try {
            // Verificar validez del token con el backend
            const response = await api.get('/auth/verify');

            if (response.data.valid) {
                setTokenState(storedToken);
                setUser(response.data.user);
                setIsAuthenticated(true);
                // Actualizar datos del usuario si cambiaron
                saveUser(response.data.user);
            } else {
                logout();
            }
        } catch (error) {
            console.error('Error verificando token:', error);
            logout();
        } finally {
            setLoading(false);
        }
    };

    const login = async (email_user, password) => {
        try {
            const response = await api.post('/auth/login', { email_user, password });

            if (response.data.token) {
                const { token, user } = response.data;
                setToken(token);
                saveUser(user);

                setTokenState(token);
                setUser(user);
                setIsAuthenticated(true);
                navigate('/dashboard');
                return { success: true };
            }
            return { success: false, message: response.data.message };
        } catch (error) {
            console.error('Error en login:', error);
            return {
                success: false,
                message: error.response?.data?.message || 'Error de conexión'
            };
        }
    };

    const register = async (name, email_user, password, rol = 'user') => {
        try {
            const response = await api.post('/auth/register', {
                name, email_user, password, rol
            });

            if (response.data.token) {
                const { token, user } = response.data;
                setToken(token);
                saveUser(user);

                setTokenState(token);
                setUser(user);
                setIsAuthenticated(true);
                navigate('/dashboard');
                return { success: true };
            }
            return { success: false, message: response.data.message };
        } catch (error) {
            console.error('Error en registro:', error);
            return {
                success: false,
                message: error.response?.data?.message || 'Error de conexión'
            };
        }
    };

    const logout = () => {
        removeToken();
        setTokenState(null);
        setUser(null);
        setIsAuthenticated(false);
        navigate('/login');
    };

    const value = {
        user,
        token,
        isAuthenticated,
        loading,
        login,
        register,
        logout,
        checkAuth
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth debe ser usado dentro de AuthProvider');
    }
    return context;
};

export default AuthContext;

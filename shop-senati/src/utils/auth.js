export const getToken = () => {
    return localStorage.getItem('token');
};

export const setToken = (token) => {
    localStorage.setItem('token', token);
};

export const removeToken = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
};

export const getUser = () => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
        try {
            return JSON.parse(userStr);
        } catch (e) {
            return null;
        }
    }
    return null;
};

export const setUser = (user) => {
    localStorage.setItem('user', JSON.stringify(user));
};

export const isAuthenticated = () => {
    const token = getToken();
    return !!token; // Devuelve true si existe el token
};

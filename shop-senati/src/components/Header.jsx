import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../css/header.css';

const Header = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    return (
        <header className="app-header">
            <div className="header-content">
                <div className="header-left">
                    <h2>Dashboard</h2>
                </div>
                <div className="header-right">
                    <div className="user-info">
                        <span className="user-name">{user?.name}</span>
                        <span className="user-rol">{user?.rol}</span>
                    </div>
                    <button onClick={logout} className="btn-logout">
                        Cerrar Sesión
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;

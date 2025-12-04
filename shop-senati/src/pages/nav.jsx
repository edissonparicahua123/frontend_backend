import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../css/nav.css';

export default function Nav() {
    const { user, logout } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const location = useLocation();

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <div className="dashboard-layout">
            {/* Sidebar */}
            <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
                <div className="sidebar-header">
                    <h2>Dashboard</h2>
                    <button className="toggle-btn" onClick={toggleSidebar}>
                        {sidebarOpen ? '←' : '→'}
                    </button>
                </div>

                {sidebarOpen && (
                    <>
                        <div className="user-section">
                            <div className="user-avatar">
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>
                            <div className="user-details">
                                <p className="user-name">{user?.name}</p>
                                <span className="user-rol">{user?.rol}</span>
                            </div>
                        </div>

                        <nav className="sidebar-nav">
                            <Link
                                to="/dashboard/product"
                                className={`nav-item ${isActive('/dashboard/product')}`}
                            >
                                <span className="nav-icon">📦</span>
                                <span className="nav-text">Productos</span>
                            </Link>
                            <Link
                                to="/dashboard/persona"
                                className={`nav-item ${isActive('/dashboard/persona')}`}
                            >
                                <span className="nav-icon">👥</span>
                                <span className="nav-text">Personas</span>
                            </Link>
                        </nav>

                        <div className="sidebar-footer">
                            <button onClick={logout} className="logout-btn">
                                <span className="nav-icon">🚪</span>
                                <span className="nav-text">Cerrar Sesión</span>
                            </button>
                        </div>
                    </>
                )}
            </aside>

            {/* Main Content */}
            <main className={`main-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
                <Outlet />
            </main>
        </div>
    );
}
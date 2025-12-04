import React, { useState } from 'react';
import '../css/dashboard-pages.css';

export default function Persona() {
    const [personas, setPersonas] = useState([
        { id: 1, nombre: "Juan Pérez", email: "juan@example.com", telefono: "999888777", estado: "Activo" },
        { id: 2, nombre: "María García", email: "maria@example.com", telefono: "999111222", estado: "Activo" },
        { id: 3, nombre: "Carlos López", email: "carlos@example.com", telefono: "999333444", estado: "Inactivo" },
        { id: 4, nombre: "Ana Martínez", email: "ana@example.com", telefono: "999555666", estado: "Activo" },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newPersona, setNewPersona] = useState({
        nombre: '',
        email: '',
        telefono: '',
        estado: 'Activo'
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewPersona(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const persona = {
            id: personas.length + 1,
            ...newPersona
        };
        setPersonas([...personas, persona]);
        setIsModalOpen(false);
        setNewPersona({ nombre: '', email: '', telefono: '', estado: 'Activo' });
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Gestión de Personas</h1>
                    <p style={{ color: '#718096', marginTop: '5px' }}>Administra usuarios y clientes</p>
                </div>
                <button className="btn-add" onClick={() => setIsModalOpen(true)}>
                    <span>+</span> Nueva Persona
                </button>
            </div>

            <div className="table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Usuario</th>
                            <th>Contacto</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {personas.map((persona) => (
                            <tr key={persona.id}>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                        <div style={{
                                            width: '40px', height: '40px', borderRadius: '12px',
                                            background: 'linear-gradient(135deg, #e0e7ff 0%, #eef2ff 100%)',
                                            color: '#667eea',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            fontWeight: 'bold', fontSize: '18px',
                                            boxShadow: '0 4px 10px rgba(0,0,0,0.05)'
                                        }}>
                                            {persona.nombre.charAt(0)}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: '600', color: '#2d3748' }}>{persona.nombre}</div>
                                            <div style={{ fontSize: '12px', color: '#718096' }}>ID: #{persona.id}</div>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                        <span style={{ fontSize: '14px', color: '#2d3748' }}>{persona.email}</span>
                                        <span style={{ fontSize: '12px', color: '#718096' }}>📞 {persona.telefono}</span>
                                    </div>
                                </td>
                                <td>
                                    <span className={`badge ${persona.estado === 'Activo' ? 'badge-active' : 'badge-inactive'}`}>
                                        {persona.estado}
                                    </span>
                                </td>
                                <td>
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <button className="action-btn" style={{ color: '#667eea' }}>Editar</button>
                                        <button className="action-btn" style={{ color: '#fc8181' }}>Borrar</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal de Creación */}
            {isModalOpen && (
                <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Registrar Nueva Persona</h2>
                            <button className="close-btn" onClick={() => setIsModalOpen(false)}>×</button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Nombre Completo</label>
                                <input
                                    type="text"
                                    name="nombre"
                                    className="form-input"
                                    placeholder="Ej: Juan Pérez"
                                    value={newPersona.nombre}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    className="form-input"
                                    placeholder="ejemplo@correo.com"
                                    value={newPersona.email}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Teléfono</label>
                                <input
                                    type="tel"
                                    name="telefono"
                                    className="form-input"
                                    placeholder="999 888 777"
                                    value={newPersona.telefono}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Estado</label>
                                <select
                                    name="estado"
                                    className="form-input"
                                    value={newPersona.estado}
                                    onChange={handleInputChange}
                                >
                                    <option value="Activo">Activo</option>
                                    <option value="Inactivo">Inactivo</option>
                                </select>
                            </div>
                            <button type="submit" className="btn-add" style={{ width: '100%', justifyContent: 'center' }}>
                                Guardar Persona
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

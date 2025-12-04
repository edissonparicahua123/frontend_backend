import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as yup from "yup";
import { useAuth } from '../context/AuthContext';
import '../css/login.css';

export default function Register() {
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { register, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    // Redirección automática si ya está logueado
    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard');
        }
    }, [isAuthenticated, navigate]);

    const RegisterSchema = yup.object().shape({
        name: yup.string()
            .required("El nombre es obligatorio")
            .min(3, "El nombre debe tener al menos 3 caracteres"),
        email_user: yup.string()
            .required("El email es obligatorio")
            .email("Debe ser un email válido"),
        password: yup.string()
            .required("La contraseña es obligatoria")
            .min(3, "La contraseña debe tener al menos 3 caracteres"),
        confirmPassword: yup.string()
            .required("Confirma tu contraseña")
            .oneOf([yup.ref('password')], 'Las contraseñas deben coincidir'),
        rol: yup.string()
            .required("Selecciona un rol")
            .oneOf(['admin', 'user'], 'Rol inválido')
    });

    const handleSubmit = async (values) => {
        setLoading(true);
        setError("");

        const result = await register(
            values.name,
            values.email_user,
            values.password,
            values.rol
        );

        if (!result.success) {
            setError(result.message);
        }

        setLoading(false);
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h2>Crear Cuenta</h2>

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                <Formik
                    initialValues={{
                        name: "",
                        email_user: "",
                        password: "",
                        confirmPassword: "",
                        rol: "user"
                    }}
                    validationSchema={RegisterSchema}
                    onSubmit={handleSubmit}
                >
                    {({ isSubmitting }) => (
                        <Form className="login-form">
                            <div className="form-group">
                                <label htmlFor="name">Nombre</label>
                                <Field
                                    type="text"
                                    name="name"
                                    id="name"
                                    placeholder="Ingresa tu nombre"
                                    className="form-input"
                                />
                                <ErrorMessage
                                    name="name"
                                    component="div"
                                    className="field-error"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email_user">Email</label>
                                <Field
                                    type="email"
                                    name="email_user"
                                    id="email_user"
                                    placeholder="Ingresa tu email"
                                    className="form-input"
                                />
                                <ErrorMessage
                                    name="email_user"
                                    component="div"
                                    className="field-error"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="password">Contraseña</label>
                                <Field
                                    type="password"
                                    name="password"
                                    id="password"
                                    placeholder="Ingresa tu contraseña"
                                    className="form-input"
                                />
                                <ErrorMessage
                                    name="password"
                                    component="div"
                                    className="field-error"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="confirmPassword">Confirmar Contraseña</label>
                                <Field
                                    type="password"
                                    name="confirmPassword"
                                    id="confirmPassword"
                                    placeholder="Confirma tu contraseña"
                                    className="form-input"
                                />
                                <ErrorMessage
                                    name="confirmPassword"
                                    component="div"
                                    className="field-error"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="rol">Rol</label>
                                <Field
                                    as="select"
                                    name="rol"
                                    id="rol"
                                    className="form-input"
                                >
                                    <option value="user">Usuario</option>
                                    <option value="admin">Administrador</option>
                                </Field>
                                <ErrorMessage
                                    name="rol"
                                    component="div"
                                    className="field-error"
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn-submit"
                                disabled={loading || isSubmitting}
                            >
                                {loading ? 'Registrando...' : 'Crear Cuenta'}
                            </button>

                            <div className="auth-switch">
                                ¿Ya tienes cuenta? <a href="/login">Inicia sesión aquí</a>
                            </div>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
}

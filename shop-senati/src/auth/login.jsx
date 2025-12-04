import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as yup from "yup";
import { useAuth } from '../context/AuthContext';
import '../css/login.css';

export default function Login() {
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    // Redirección automática si ya está logueado
    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard');
        }
    }, [isAuthenticated, navigate]);

    const LoginSchema = yup.object().shape({
        email_user: yup.string()
            .required("El email es obligatorio")
            .email("Debe ser un email válido"),
        password: yup.string()
            .required("La contraseña es obligatoria")
            .min(3, "La contraseña debe tener al menos 3 caracteres")
    });

    const handleSubmit = async (values) => {
        setLoading(true);
        setError("");

        const result = await login(values.email_user, values.password);

        if (!result.success) {
            setError(result.message);
        }

        setLoading(false);
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h2>Iniciar Sesión</h2>

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                <Formik
                    initialValues={{
                        email_user: "",
                        password: ""
                    }}
                    validationSchema={LoginSchema}
                    onSubmit={handleSubmit}
                >
                    {({ isSubmitting }) => (
                        <Form className="login-form">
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

                            <button
                                type="submit"
                                className="btn-submit"
                                disabled={loading || isSubmitting}
                            >
                                {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
                            </button>

                            <div className="auth-switch">
                                ¿No tienes cuenta? <a href="/register">Regístrate aquí</a>
                            </div>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
}

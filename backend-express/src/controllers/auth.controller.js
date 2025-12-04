const AuthUser = require("../models/auth");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const SECRET_KEY = "clavesecreta"; // En producción, usar variable de entorno

module.exports = {
    async register(req, res) {
        try {
            const { name, email_user, password, rol } = req.body;
            console.log('Registro:', req.body);

            // Validar campos requeridos
            if (!name || !email_user || !password) {
                return res.status(400).json({
                    message: "Todos los campos son obligatorios"
                });
            }

            // Validar rol
            const validRoles = ['admin', 'user'];
            const userRole = rol && validRoles.includes(rol) ? rol : 'user';

            // Verificar si el usuario ya existe
            const existingUser = await AuthUser.findOne({ where: { email_user } });
            if (existingUser) {
                return res.status(400).json({
                    message: "El email ya está registrado"
                });
            }

            // Hash de la contraseña
            const password_hashed = await bcrypt.hash(password, 10);

            // Crear usuario
            const new_user = await AuthUser.create({
                name: name,
                email_user: email_user,
                password: password_hashed,
                rol: userRole
            });

            // Crear token
            const token = jwt.sign(
                {
                    id: new_user.id,
                    email_user: new_user.email_user,
                    rol: new_user.rol
                },
                SECRET_KEY,
                { expiresIn: '24h' }
            );

            res.status(201).json({
                message: "Usuario creado exitosamente",
                token: token,
                user: {
                    id: new_user.id,
                    name: new_user.name,
                    email_user: new_user.email_user,
                    rol: new_user.rol
                }
            });
        } catch (error) {
            console.error('Error en registro:', error);
            res.status(500).json({
                message: "Error al crear usuario",
                error: error.message
            });
        }
    },

    async login(req, res) {
        try {
            const { email_user, password } = req.body;

            // Validar campos
            if (!email_user || !password) {
                return res.status(400).json({
                    message: "Email y contraseña son obligatorios"
                });
            }

            // Buscar usuario
            const user = await AuthUser.findOne({ where: { email_user } });

            if (!user) {
                return res.status(404).json({
                    message: "Email no encontrado"
                });
            }

            // Verificar contraseña
            const user_valid = await bcrypt.compare(password, user.password);

            if (!user_valid) {
                return res.status(401).json({
                    message: "Contraseña incorrecta"
                });
            }

            // Crear token
            const token = jwt.sign(
                {
                    id: user.id,
                    email_user: user.email_user,
                    rol: user.rol
                },
                SECRET_KEY,
                { expiresIn: '24h' }
            );

            res.json({
                message: "Login exitoso",
                token: token,
                user: {
                    id: user.id,
                    name: user.name,
                    email_user: user.email_user,
                    rol: user.rol
                }
            });
        } catch (error) {
            console.error('Error en login:', error);
            res.status(500).json({
                message: "Error al iniciar sesión",
                error: error.message
            });
        }
    },

    async verifyToken(req, res) {
        try {
            const token = req.headers.authorization?.split(' ')[1];

            if (!token) {
                return res.status(401).json({
                    message: "Token no proporcionado"
                });
            }

            const decoded = jwt.verify(token, SECRET_KEY);

            // Buscar usuario actualizado
            const user = await AuthUser.findByPk(decoded.id, {
                attributes: ['id', 'name', 'email_user', 'rol']
            });

            if (!user) {
                return res.status(404).json({
                    message: "Usuario no encontrado"
                });
            }

            res.json({
                valid: true,
                user: user
            });
        } catch (error) {
            if (error.name === 'TokenExpiredError') {
                return res.status(401).json({
                    message: "Token expirado"
                });
            }
            res.status(401).json({
                message: "Token inválido"
            });
        }
    },

    async logout(req, res) {
        // En un sistema con tokens JWT, el logout se maneja en el frontend
        // eliminando el token del localStorage
        res.json({
            message: "Sesión cerrada exitosamente"
        });
    }
}
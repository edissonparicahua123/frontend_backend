const express = require("express");
const sequelize = require("./settings/db");
const authMiddleware = require("./middleware/authentification");
const cors = require("cors");

// ROUTES
const userRoutes = require("./routes/user.routes");
const authRoutes = require("./routes/auth.routes");

const app = express();
app.use(express.json());

// Configurar CORS para permitir solo el frontend
const corsOptions = {
    origin: 'http://localhost:5173',
    credentials: true,
    optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

app.use("/api/auth", authRoutes);

// PROTECTED
app.use("/u", authMiddleware, userRoutes);

// Sincronizar base de datos y crear tablas
sequelize.authenticate()
    .then(() => {
        console.log("✅ Conectado a la base de datos");
        return sequelize.sync({ alter: true }); // Crear/actualizar tablas
    })
    .then(() => {
        console.log("✅ Tablas sincronizadas correctamente");
    })
    .catch(err => console.error("❌ Error: ", err));

module.exports = app;
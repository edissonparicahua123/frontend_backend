const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
    "senati_users",
    "senati",      // usuario
    "senati123",   // contraseña
    {
        host: "localhost",
        dialect: "mysql",
        logging: false
    }
);

module.exports = sequelize;
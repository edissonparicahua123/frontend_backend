const { DataTypes } = require("sequelize");
const sequelize = require("../settings/db");


const AuthUser = sequelize.define(
    'AuthUser',
    {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        email_user: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false
        },
        rol: {
            type: DataTypes.ENUM('admin', 'user'),
            allowNull: false,
            defaultValue: 'user'
        }
    },
    {
        tableName: 'users',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at'
    }
);

module.exports = AuthUser;
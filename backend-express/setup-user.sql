-- Crear la base de datos si no existe
CREATE DATABASE IF NOT EXISTS senati_users;

-- Crear un nuevo usuario para desarrollo
CREATE USER IF NOT EXISTS 'senati'@'localhost' IDENTIFIED BY 'senati123';

-- Dar todos los permisos al usuario sobre la base de datos
GRANT ALL PRIVILEGES ON senati_users.* TO 'senati'@'localhost';

-- Aplicar los cambios
FLUSH PRIVILEGES;

-- Mostrar los usuarios
SELECT User, Host FROM mysql.user WHERE User = 'senati';

-- Usar la base de datos
USE senati_users;

-- Mostrar las tablas (debería estar vacío por ahora)
SHOW TABLES;

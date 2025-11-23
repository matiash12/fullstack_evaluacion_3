// backend/src/controllers/userController.js
const { User } = require('../models');

const bcrypt = require('bcryptjs');

/**
 * Crear un nuevo usuario (Registro)
 * Endpoint: POST /api/users/register
 */
const register = async (req, res) => {
    try {
        // 1. Recibir datos del cliente (Postman o React)
        const { username, email, password } = req.body;

        // 2. Validar que no falten datos
        if (!username || !email || !password) {
            return res.status(400).json({ message: 'Faltan datos obligatorios' });
        }

        // 3. Verificar si el usuario ya existe
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: 'El correo ya está registrado' });
        }

        // 4. Encriptar contraseña (Seguridad con bcrypt)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 5. Crear usuario en la Base de Datos
        const newUser = await User.create({
            username,
            email,
            password: hashedPassword,
            role: 'client' // Por defecto es cliente
        });

        // 6. Responder al cliente
        res.status(201).json({
            message: 'Usuario creado exitosamente',
            user: {
                id: newUser.id,
                username: newUser.username,
                email: newUser.email,
                role: newUser.role
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error en el servidor', error });
    }
};


/**
 * Iniciar sesión
 * Endpoint: POST /api/users/login
 */
const jwt = require('jsonwebtoken'); // Importamos JWT
const login = async (req, res) => {
    try {
        console.log("➡️ INTENTO DE LOGIN");
        console.log("📩 Body completo:", req.body);
        console.log("🔑 Password extraído:", req.body.password);
        const { email, password } = req.body;

        // 1. Buscar usuario por email
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(400).json({ message: 'Credenciales inválidas (Usuario no encontrado)' });
        }

        // 2. Verificar contraseña (comparar texto plano con hash)
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
            return res.status(400).json({ message: 'Credenciales inválidas (Contraseña incorrecta)' });
        }

        // 3. Crear Token JWT (La "llave" digital)
        // IMPORTANTE: Usa una palabra secreta segura. En producción va en .env
        const token = jwt.sign(
            { id: user.id, role: user.role }, 
            process.env.JWT_SECRET || 'palabra_secreta_super_segura', 
            { expiresIn: '1h' } // El token expira en 1 hora
        );

        // 4. Responder con el Token
        res.json({
            message: 'Login exitoso',
            token, // El frontend guardará esto
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error en el servidor', error });
    }
};

/**
 * Obtener perfil del usuario autenticado
 * Endpoint: GET /api/users/profile
 */
const getProfile = async (req, res) => {
    try {
        const user = await User.findByPk(req.userId, {
            attributes: { exclude: ['password'] } // NO devolver contraseña
        });
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener perfil', error });
    }
};

/**
 * Obtener todos los usuarios (Solo Admin - Proteger luego)
 * Endpoint: GET /api/users/
 */
const getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ['password'] }
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener usuarios', error });
    }
};

/**
 * Actualizar usuario
 * Endpoint: PUT /api/users/:id
 */
const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { username, email } = req.body;

        // Solo permitimos que el usuario se edite a sí mismo (o sea admin)
        // req.userId viene del token
        if (req.userId != id && req.userRole !== 'admin') {
            return res.status(403).json({ message: 'No tienes permiso para editar este usuario' });
        }

        await User.update({ username, email }, { where: { id } });
        res.json({ message: 'Usuario actualizado correctamente' });
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar', error });
    }
};

/**
 * Eliminar usuario
 * Endpoint: DELETE /api/users/:id
 */
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        
        if (req.userRole !== 'admin') {
             return res.status(403).json({ message: 'Solo administradores pueden eliminar usuarios' });
        }

        await User.destroy({ where: { id } });
        res.json({ message: 'Usuario eliminado' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar', error });
    }
};

// Exportamos las funciones
module.exports = {
    register,
    login,
    getProfile,
    getAllUsers,
    updateUser,
    deleteUser
};
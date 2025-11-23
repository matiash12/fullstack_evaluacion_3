// backend/src/routes/userRoutes.js
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const verifyToken = require('../middleware/authMiddleware'); // Importar middleware

// Rutas Públicas
router.post('/register', userController.register);
router.post('/login', userController.login); 


// Rutas Protegidas (Necesitan Token)
router.get('/profile', verifyToken, userController.getProfile); // Ver mi perfil
router.get('/', verifyToken, userController.getAllUsers); // Ver todos
router.put('/:id', verifyToken, userController.updateUser); // Editar
router.delete('/:id', verifyToken, userController.deleteUser); // Borrar
module.exports = router;
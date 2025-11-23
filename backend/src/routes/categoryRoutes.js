const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');
const verifyToken = require('../middleware/authMiddleware');

// Rutas
router.get('/', categoryController.getAllCategories); // Cualquiera puede ver
router.post('/', verifyToken, categoryController.createCategory); // Solo admin con token
router.delete('/:id', verifyToken, categoryController.deleteCategory); // Solo admin con token

module.exports = router;
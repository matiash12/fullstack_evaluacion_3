const express = require('express');
const router = express.Router();
const favoriteController = require('../controllers/favoriteController');
const verifyToken = require('../middleware/authMiddleware');

// Todas las rutas de favoritos requieren estar logueado
router.post('/', verifyToken, favoriteController.addFavorite);
router.get('/', verifyToken, favoriteController.getMyFavorites);
router.delete('/:id', verifyToken, favoriteController.removeFavorite);

module.exports = router;
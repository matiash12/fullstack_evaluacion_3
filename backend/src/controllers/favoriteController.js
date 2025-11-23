const { Favorite, Product } = require('../models');

// 1. Agregar a Favoritos
const addFavorite = async (req, res) => {
    try {
        const { productId } = req.body;
        const userId = req.userId; // Viene del token

        // Verificar si ya existe para no duplicar
        const existing = await Favorite.findOne({ where: { userId, productId } });
        if (existing) {
            return res.status(400).json({ message: 'El producto ya está en favoritos' });
        }

        const fav = await Favorite.create({ userId, productId });
        res.status(201).json({ message: 'Agregado a favoritos', favorite: fav });
    } catch (error) {
        res.status(500).json({ message: 'Error al agregar favorito', error });
    }
};

// 2. Ver mis Favoritos (Incluyendo los datos del producto)
const getMyFavorites = async (req, res) => {
    try {
        const userId = req.userId;
        const favorites = await Favorite.findAll({
            where: { userId },
            include: [Product] // Esto hace la magia: trae los detalles del producto
        });
        res.json(favorites);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener favoritos', error });
    }
};

// 3. Eliminar de Favoritos
const removeFavorite = async (req, res) => {
    try {
        const { id } = req.params; // El ID del favorito, no del producto
        const userId = req.userId;

        const deleted = await Favorite.destroy({ where: { id, userId } });

        if (!deleted) return res.status(404).json({ message: 'Favorito no encontrado' });

        res.json({ message: 'Eliminado de favoritos' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar', error });
    }
};

module.exports = { addFavorite, getMyFavorites, removeFavorite };
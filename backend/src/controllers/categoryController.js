const { Category } = require('../models'); // Importamos el modelo que acabas de crear

/**
 * 1. Listar todas las categorías (Público)
 * Endpoint: GET /api/categories
 */
const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.findAll();
        res.json(categories);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener categorías', error });
    }
};

/**
 * 2. Crear categoría (Solo Admin)
 * Endpoint: POST /api/categories
 */
const createCategory = async (req, res) => {
    try {
        // Validar si es Admin (El middleware verifyToken ya llenó req.userRole)
        if (req.userRole !== 'admin') {
            return res.status(403).json({ message: 'Acceso denegado: Solo administradores' });
        }

        const { name, description } = req.body;

        // Validar datos
        if (!name) {
            return res.status(400).json({ message: 'El nombre es obligatorio' });
        }

        const newCategory = await Category.create({ name, description });
        res.status(201).json({ message: 'Categoría creada', category: newCategory });

    } catch (error) {
        res.status(500).json({ message: 'Error al crear categoría', error });
    }
};

/**
 * 3. Eliminar categoría (Solo Admin)
 * Endpoint: DELETE /api/categories/:id
 */
const deleteCategory = async (req, res) => {
    try {
        if (req.userRole !== 'admin') {
            return res.status(403).json({ message: 'Acceso denegado' });
        }

        const { id } = req.params;
        const deleted = await Category.destroy({ where: { id } });

        if (!deleted) {
            return res.status(404).json({ message: 'Categoría no encontrada' });
        }

        res.json({ message: 'Categoría eliminada' });

    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar categoría', error });
    }
};

module.exports = {
    getAllCategories,
    createCategory,
    deleteCategory
};
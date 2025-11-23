const { Product } = require('../models');

/**
 * Obtener todos los productos (Público)
 * GET /api/products
 */
const getAllProducts = async (req, res) => {
    try {
        const products = await Product.findAll();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener productos', error });
    }
};

/**
 * Obtener un producto por ID (Público)
 * GET /api/products/:id
 */
const getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);
        
        if (!product) {
            return res.status(404).json({ message: 'Producto no encontrado' });
        }
        
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener el producto', error });
    }
};

/**
 * Crear producto (Solo Admin)
 * POST /api/products
 */
const createProduct = async (req, res) => {
    try {
        // Verificar rol (Middleware ya verificó token, aquí verificamos permiso)
        if (req.userRole !== 'admin') {
            return res.status(403).json({ message: 'Acceso denegado: Solo administradores' });
        }

        const { name, price, stock, image, description } = req.body;

        const newProduct = await Product.create({
            name, price, stock, image, description
        });

        res.status(201).json({ message: 'Producto creado', product: newProduct });
    } catch (error) {
        res.status(500).json({ message: 'Error al crear producto', error });
    }
};

/**
 * Actualizar producto (Solo Admin)
 * PUT /api/products/:id
 */
const updateProduct = async (req, res) => {
    try {
        if (req.userRole !== 'admin') {
            return res.status(403).json({ message: 'Acceso denegado' });
        }

        const { id } = req.params;
        const updated = await Product.update(req.body, { where: { id } });

        if (updated[0] === 0) {
            return res.status(404).json({ message: 'Producto no encontrado' });
        }

        res.json({ message: 'Producto actualizado correctamente' });
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar', error });
    }
};

/**
 * Eliminar producto (Solo Admin)
 * DELETE /api/products/:id
 */
const deleteProduct = async (req, res) => {
    try {
        if (req.userRole !== 'admin') {
            return res.status(403).json({ message: 'Acceso denegado' });
        }

        const { id } = req.params;
        const deleted = await Product.destroy({ where: { id } });

        if (!deleted) {
            return res.status(404).json({ message: 'Producto no encontrado' });
        }

        res.json({ message: 'Producto eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar', error });
    }
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
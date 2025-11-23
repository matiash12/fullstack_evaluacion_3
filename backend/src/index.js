// backend/src/index.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { sequelize } = require('./models'); // Importamos la conexión

const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const favoriteRoutes = require('./routes/favoriteRoutes');
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(cors());
app.use(express.json());
// Rutas de la API
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/favorites', favoriteRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({ 
        message: "API de Puerto Electronic funcionando con Supabase 🚀",
        db_status: "Conectando..." 
    });
});

// Iniciar servidor y verificar conexión a Base de Datos
app.listen(PORT, async () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    try {
        await sequelize.authenticate();
        console.log('✅ Conexión a Supabase exitosa');
    } catch (error) {
        console.error('❌ Error conectando a Supabase:', error);
    }
});
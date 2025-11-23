// backend/src/middleware/authMiddleware.js
const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    // 1. Leer el token del header (Authorization: Bearer xxxxx)
    const authHeader = req.headers['authorization'];
    
    if (!authHeader) {
        return res.status(403).json({ message: 'Token no proporcionado' });
    }

    // El formato suele ser "Bearer TOKEN", así que separamos
    const token = authHeader.split(' ')[1]; 

    if (!token) {
        return res.status(403).json({ message: 'Formato de token inválido' });
    }

    // 2. Verificar el token
    jwt.verify(token, process.env.JWT_SECRET || 'palabra_secreta_super_segura', (err, decoded) => {
        if (err) {
            return res.status(401).json({ message: 'Token inválido o expirado' });
        }
        
        // 3. Guardar datos del usuario en la petición para usarlos después
        req.userId = decoded.id;
        req.userRole = decoded.role;
        next(); // Continuar al siguiente paso (el controlador)
    });
};

module.exports = verifyToken;
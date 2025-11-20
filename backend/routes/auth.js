const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Login
router.post('/login', (req, res) => {
    const { email, password } = req.body;
    
    const query = 'SELECT * FROM usuarios WHERE email = ? AND password = ?';
    
    db.query(query, [email, password], (err, results) => {
        if (err) {
            return res.status(500).json({ 
                error: 'Error en el servidor',
                details: err.message 
            });
        }
        
        if (results.length === 0) {
            return res.status(401).json({ 
                error: 'Credenciales incorrectas' 
            });
        }
        
        const usuario = results[0];
        res.json({
            success: true,
            message: 'Login exitoso',
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                email: usuario.email,
                rol: usuario.rol
            }
        });
    });
});

module.exports = router;
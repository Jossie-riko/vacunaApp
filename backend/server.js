const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const pacientesRoutes = require('./routes/pacientes');

const app = express();
const PORT = 5001;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/pacientes', pacientesRoutes);

// Ruta raíz
app.get('/', (req, res) => {
    res.json({ 
        message: '🏥 API VacunaApp funcionando correctamente',
        version: '1.0.0'
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📋 Endpoints disponibles:`);
    console.log(`   - POST http://localhost:${PORT}/api/auth/login`);
    console.log(`   - GET  http://localhost:${PORT}/api/pacientes`);
    console.log(`   - POST http://localhost:${PORT}/api/pacientes`);
    console.log(`   - PUT  http://localhost:${PORT}/api/pacientes/:id`);
    console.log(`   - DELETE http://localhost:${PORT}/api/pacientes/:id`);
});

module.exports = app;
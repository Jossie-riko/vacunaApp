const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Obtener todos los pacientes
router.get('/', (req, res) => {
    const query = 'SELECT * FROM pacientes ORDER BY id DESC';
    
    db.query(query, (err, results) => {
        if (err) {
            return res.status(500).json({ 
                error: 'Error al obtener pacientes',
                details: err.message 
            });
        }
        res.json(results);
    });
});

// Obtener un paciente por ID
router.get('/:id', (req, res) => {
    const query = 'SELECT * FROM pacientes WHERE id = ?';
    
    db.query(query, [req.params.id], (err, results) => {
        if (err) {
            return res.status(500).json({ 
                error: 'Error al obtener paciente',
                details: err.message 
            });
        }
        
        if (results.length === 0) {
            return res.status(404).json({ error: 'Paciente no encontrado' });
        }
        
        res.json(results[0]);
    });
});

// Crear nuevo paciente
router.post('/', (req, res) => {
    const { nombre, cedula, edad, vacuna, dosis, fecha_vacunacion } = req.body;
    
    const query = 'INSERT INTO pacientes (nombre, cedula, edad, vacuna, dosis, fecha_vacunacion) VALUES (?, ?, ?, ?, ?, ?)';
    
    db.query(query, [nombre, cedula, edad, vacuna, dosis, fecha_vacunacion], (err, result) => {
        if (err) {
            return res.status(500).json({ 
                error: 'Error al crear paciente',
                details: err.message 
            });
        }
        
        res.status(201).json({
            message: 'Paciente registrado exitosamente',
            id: result.insertId
        });
    });
});

// Actualizar paciente
router.put('/:id', (req, res) => {
    const { nombre, cedula, edad, vacuna, dosis, fecha_vacunacion } = req.body;
    
    const query = 'UPDATE pacientes SET nombre = ?, cedula = ?, edad = ?, vacuna = ?, dosis = ?, fecha_vacunacion = ? WHERE id = ?';
    
    db.query(query, [nombre, cedula, edad, vacuna, dosis, fecha_vacunacion, req.params.id], (err, result) => {
        if (err) {
            return res.status(500).json({ 
                error: 'Error al actualizar paciente',
                details: err.message 
            });
        }
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Paciente no encontrado' });
        }
        
        res.json({ message: 'Paciente actualizado exitosamente' });
    });
});

// Eliminar paciente
router.delete('/:id', (req, res) => {
    const query = 'DELETE FROM pacientes WHERE id = ?';
    
    db.query(query, [req.params.id], (err, result) => {
        if (err) {
            return res.status(500).json({ 
                error: 'Error al eliminar paciente',
                details: err.message 
            });
        }
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Paciente no encontrado' });
        }
        
        res.json({ message: 'Paciente eliminado exitosamente' });
    });
});

module.exports = router;
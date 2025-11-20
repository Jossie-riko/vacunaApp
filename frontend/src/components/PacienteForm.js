import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './PacienteForm.css';

function PacienteForm({ paciente, onClose }) {
  const [formData, setFormData] = useState({
    nombre: '',
    cedula: '',
    edad: '',
    vacuna: '',
    dosis: '',
    fecha_vacunacion: ''
  });

  useEffect(() => {
    if (paciente) {
      setFormData({
        ...paciente,
        fecha_vacunacion: paciente.fecha_vacunacion.split('T')[0]
      });
    }
  }, [paciente]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (paciente) {
        await axios.put(`http://localhost:5001/api/pacientes/${paciente.id}`, formData);
        alert('✅ Paciente actualizado exitosamente');
      } else {
        await axios.post('http://localhost:5001/api/pacientes', formData);
        alert('✅ Paciente registrado exitosamente');
      }
      onClose();
    } catch (error) {
      alert('❌ Error: ' + (error.response?.data?.error || 'Error al guardar'));
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h3>{paciente ? '✏️ Editar Registro' : '➕ Nuevo Registro'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Nombre Completo *</label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
                placeholder="Juan Pérez"
              />
            </div>

            <div className="form-group">
              <label>Cédula *</label>
              <input
                type="text"
                name="cedula"
                value={formData.cedula}
                onChange={handleChange}
                required
                placeholder="1001234567"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Edad *</label>
              <input
                type="number"
                name="edad"
                value={formData.edad}
                onChange={handleChange}
                required
                min="1"
                max="120"
              />
            </div>

            <div className="form-group">
              <label>Vacuna *</label>
              <select
                name="vacuna"
                value={formData.vacuna}
                onChange={handleChange}
                required
              >
                <option value="">Seleccione...</option>
                <option value="COVID-19 Pfizer">COVID-19 Pfizer</option>
                <option value="COVID-19 Moderna">COVID-19 Moderna</option>
                <option value="COVID-19 AstraZeneca">COVID-19 AstraZeneca</option>
                <option value="Influenza">Influenza</option>
                <option value="Hepatitis B">Hepatitis B</option>
                <option value="Fiebre Amarilla">Fiebre Amarilla</option>
                <option value="Tetanos">Tétanos</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Dosis *</label>
              <input
                type="number"
                name="dosis"
                value={formData.dosis}
                onChange={handleChange}
                required
                min="1"
                max="5"
              />
            </div>

            <div className="form-group">
              <label>Fecha de Vacunación *</label>
              <input
                type="date"
                name="fecha_vacunacion"
                value={formData.fecha_vacunacion}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="btn-cancel">
              Cancelar
            </button>
            <button type="submit" className="btn-save">
              {paciente ? 'Actualizar' : 'Registrar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PacienteForm;
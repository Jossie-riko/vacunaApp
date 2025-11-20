import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import PacienteForm from '../components/PacienteForm';
import PacienteList from '../components/PacienteList';
import './Dashboard.css';

function Dashboard({ user, setUser }) {
  const [pacientes, setPacientes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingPaciente, setEditingPaciente] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPacientes();
  }, []);

  const fetchPacientes = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/pacientes');
      setPacientes(response.data);
    } catch (error) {
      console.error('Error al obtener pacientes:', error);
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleEdit = (paciente) => {
    setEditingPaciente(paciente);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este registro?')) {
      try {
        await axios.delete(`http://localhost:5001/api/pacientes/${id}`);
        fetchPacientes();
      } catch (error) {
        alert('Error al eliminar paciente');
      }
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingPaciente(null);
    fetchPacientes();
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="navbar-brand">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="white"/>
            <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2"/>
            <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2"/>
          </svg>
          <h2>VacunaApp</h2>
        </div>
        <div className="navbar-user">
          <span>👤 {user.nombre}</span>
          <button onClick={handleLogout} className="logout-btn">Cerrar Sesión</button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>📋 Registro de Vacunación</h1>
          <button 
            onClick={() => setShowForm(!showForm)} 
            className="btn-primary"
          >
            {showForm ? '❌ Cancelar' : '➕ Nuevo Registro'}
          </button>
        </div>

        {showForm && (
          <PacienteForm 
            paciente={editingPaciente}
            onClose={handleFormClose}
          />
        )}

        <PacienteList 
          pacientes={pacientes}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}

export default Dashboard;
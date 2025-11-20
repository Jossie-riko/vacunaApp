import React from 'react';
import './PacienteList.css';

function PacienteList({ pacientes, onEdit, onDelete }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="list-container">
      <div className="stats">
        <div className="stat-card">
          <span className="stat-icon">👥</span>
          <div>
            <h3>{pacientes.length}</h3>
            <p>Pacientes Registrados</p>
          </div>
        </div>
      </div>

      {pacientes.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📋</span>
          <h3>No hay registros</h3>
          <p>Comienza agregando un nuevo paciente</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="pacientes-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Cédula</th>
                <th>Edad</th>
                <th>Vacuna</th>
                <th>Dosis</th>
                <th>Fecha</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {pacientes.map((paciente) => (
                <tr key={paciente.id}>
                  <td>#{paciente.id}</td>
                  <td className="nombre-col">{paciente.nombre}</td>
                  <td>{paciente.cedula}</td>
                  <td>{paciente.edad} años</td>
                  <td className="vacuna-col">
                    <span className="vacuna-badge">{paciente.vacuna}</span>
                  </td>
                  <td>
                    <span className="dosis-badge">Dosis {paciente.dosis}</span>
                  </td>
                  <td>{formatDate(paciente.fecha_vacunacion)}</td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        onClick={() => onEdit(paciente)}
                        className="btn-edit"
                        title="Editar"
                      >
                        ✏️
                      </button>
                      <button 
                        onClick={() => onDelete(paciente.id)}
                        className="btn-delete"
                        title="Eliminar"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default PacienteList;
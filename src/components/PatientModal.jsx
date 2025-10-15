import React from 'react';

export default function PatientModal({ patient, onClose }) {
  if (!patient) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{patient.name}</h2>
        <p><strong>Age:</strong> {patient.age}</p>
        <p><strong>Email:</strong> {patient.email}</p>
        <p><strong>Phone:</strong> {patient.phone}</p>
        <p><strong>Address:</strong> {patient.address}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

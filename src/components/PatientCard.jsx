import React from 'react';

export default function PatientCard({ patient, onView }) {
  return (
    <div className="patient-card">
      <h3>{patient.name}</h3>
      <p>Age: {patient.age}</p>
      <p>Contact: {patient.phone}</p>
      <button onClick={() => onView(patient)}>View Details</button>
    </div>
  );
}

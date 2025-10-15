import React, { useEffect, useState } from 'react';
import PatientCard from '../components/PatientCard';
import PatientModal from '../components/PatientModal';
import AddPatientForm from '../components/AddPatientForm';

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch mock patient data
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((p) => ({
          id: p.id,
          name: p.name,
          email: p.email,
          phone: p.phone,
          address: p.address.city,
          age: Math.floor(Math.random() * 40) + 20,
        }));
        setPatients(formatted);
        setLoading(false);
      })
      .catch((err) => {
        setError('Failed to fetch patients.');
        setLoading(false);
      });
  }, []);

  const handleAdd = (newPatient) => {
    setPatients([...patients, newPatient]);
  };

  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>Loading patients...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div>
      <h2>Patients List</h2>
      <input
        className="search-bar"
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <AddPatientForm onAdd={handleAdd} />

      <div className="patient-grid">
        {filteredPatients.map((p) => (
          <PatientCard key={p.id} patient={p} onView={setSelected} />
        ))}
      </div>

      {selected && <PatientModal patient={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

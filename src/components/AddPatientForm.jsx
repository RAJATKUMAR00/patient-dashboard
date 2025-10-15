import React, { useState } from 'react';

export default function AddPatientForm({ onAdd }) {
  const [form, setForm] = useState({ name: '', age: '', phone: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name) return;
    onAdd({ ...form, id: Date.now() });
    setForm({ name: '', age: '', phone: '' });
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        type="number"
        placeholder="Age"
        value={form.age}
        onChange={(e) => setForm({ ...form, age: e.target.value })}
      />
      <input
        type="text"
        placeholder="Phone"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />
      <button type="submit">Add Patient</button>
    </form>
  );
}

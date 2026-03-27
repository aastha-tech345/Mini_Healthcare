import { useState } from 'react';
import { adminRegisterPatient } from '../../services/api';
import { styles as s } from './adminStyles';

const AddPatientPage = () => {
  const [form, setForm] = useState({ name: '', age: '', gender: 'Male', contact: '', address: '', diagnosis: '', status: 'outpatient' });
  const [message, setMessage] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setMessage(null);
    try {
      const { data } = await adminRegisterPatient(form);
      setMessage(`Patient "${data.name}" added successfully.`);
      setForm({ name: '', age: '', gender: 'Male', contact: '', address: '', diagnosis: '', status: 'outpatient' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add patient');
    }
  };

  return (
    <div style={s.page}>
      <h3>Add Patient</h3>
      {message && <p style={s.success}>{message}</p>}
      {error && <p style={s.error}>{error}</p>}
      <form onSubmit={handleSubmit} style={s.form}>
        <input style={s.input} name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
        <input style={s.input} name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} required />
        <select style={s.input} name="gender" value={form.gender} onChange={handleChange}>
          <option>Male</option><option>Female</option><option>Other</option>
        </select>
        <input style={s.input} name="contact" placeholder="Contact Number" value={form.contact} onChange={handleChange} required />
        <input style={s.input} name="address" placeholder="Address" value={form.address} onChange={handleChange} />
        <input style={s.input} name="diagnosis" placeholder="Diagnosis" value={form.diagnosis} onChange={handleChange} />
        <select style={s.input} name="status" value={form.status} onChange={handleChange}>
          <option value="outpatient">Outpatient</option>
          <option value="admitted">Admitted</option>
          <option value="discharged">Discharged</option>
        </select>
        <button style={s.btn} type="submit">Add Patient</button>
      </form>
    </div>
  );
};

export default AddPatientPage;

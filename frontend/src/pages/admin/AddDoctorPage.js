import { useState } from 'react';
import { adminRegisterDoctor } from '../../services/api';
import { styles } from './adminStyles';

const AddDoctorPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', specialization: '' });
  const [message, setMessage] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setMessage(null);
    try {
      const { data } = await adminRegisterDoctor(form);
      setMessage(`Doctor "${data.name}" registered successfully.`);
      setForm({ name: '', email: '', password: '', specialization: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register doctor');
    }
  };

  return (
    <div style={styles.page}>
      <h3>Add Doctor</h3>
      {message && <p style={styles.success}>{message}</p>}
      {error && <p style={styles.error}>{error}</p>}
      <form onSubmit={handleSubmit} style={styles.form}>
        <input style={styles.input} name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
        <input style={styles.input} name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input style={styles.input} name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <input style={styles.input} name="specialization" placeholder="Specialization (e.g. Cardiology)" value={form.specialization} onChange={handleChange} />
        <button style={styles.btn} type="submit">Register Doctor</button>
      </form>
    </div>
  );
};

export default AddDoctorPage;

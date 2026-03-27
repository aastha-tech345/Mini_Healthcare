import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createPatient, updatePatient, getPatient } from '../services/api';

const defaultForm = { name: '', age: '', gender: 'Male', contact: '', address: '', diagnosis: '', status: 'outpatient' };

const PatientFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(defaultForm);
  const [error, setError] = useState('');
  const isEdit = Boolean(id);

  useEffect(() => {
    if (isEdit) {
      getPatient(id).then(({ data }) => setForm(data)).catch(() => setError('Failed to load patient'));
    }
  }, [id, isEdit]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isEdit) {
        await updatePatient(id, form);
      } else {
        await createPatient(form);
      }
      navigate('/patients');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save patient');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>{isEdit ? 'Edit Patient' : 'Add Patient'}</h2>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit}>
          {['name', 'age', 'contact', 'address', 'diagnosis'].map((field) => (
            <input key={field} style={styles.input} name={field} placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={form[field]} onChange={handleChange} required={['name', 'age', 'contact'].includes(field)} />
          ))}
          <select style={styles.input} name="gender" value={form.gender} onChange={handleChange}>
            <option>Male</option><option>Female</option><option>Other</option>
          </select>
          <select style={styles.input} name="status" value={form.status} onChange={handleChange}>
            <option value="outpatient">Outpatient</option>
            <option value="admitted">Admitted</option>
            <option value="discharged">Discharged</option>
          </select>
          <button style={styles.btn} type="submit">{isEdit ? 'Update' : 'Create'} Patient</button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: { display: 'flex', justifyContent: 'center', padding: '32px' },
  card: { background: '#fff', padding: '32px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', width: '420px' },
  input: { display: 'block', width: '100%', padding: '10px', marginBottom: '12px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' },
  btn: { width: '100%', padding: '10px', background: '#1a73e8', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem' },
  error: { color: 'red', marginBottom: '12px' },
};

export default PatientFormPage;

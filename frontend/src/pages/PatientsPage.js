import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPatients, deletePatient } from '../services/api';

const PatientsPage = () => {
  const [patients, setPatients] = useState([]);
  const [error, setError] = useState('');

  const fetchPatients = async () => {
    try {
      const { data } = await getPatients();
      setPatients(data);
    } catch (err) {
      setError('Failed to load patients');
    }
  };

  useEffect(() => { fetchPatients(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this patient?')) return;
    try {
      await deletePatient(id);
      setPatients(patients.filter((p) => p._id !== id));
    } catch {
      setError('Failed to delete patient');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>Patients</h2>
        <Link to="/patients/new" style={styles.addBtn}>+ Add Patient</Link>
      </div>
      {error && <p style={styles.error}>{error}</p>}
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Name</th><th>Age</th><th>Gender</th><th>Status</th><th>Contact</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((p) => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>{p.age}</td>
              <td>{p.gender}</td>
              <td>{p.status}</td>
              <td>{p.contact}</td>
              <td>
                <Link to={`/patients/${p._id}/edit`} style={styles.editBtn}>Edit</Link>
                <button onClick={() => handleDelete(p._id)} style={styles.deleteBtn}>Delete</button>
              </td>
            </tr>
          ))}
          {patients.length === 0 && (
            <tr><td colSpan="6" style={{ textAlign: 'center', padding: '16px' }}>No patients found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  container: { padding: '24px', maxWidth: '1000px', margin: '0 auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' },
  addBtn: { background: '#1a73e8', color: '#fff', padding: '8px 16px', borderRadius: '4px', textDecoration: 'none' },
  table: { width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  editBtn: { marginRight: '8px', color: '#1a73e8', textDecoration: 'none' },
  deleteBtn: { background: 'transparent', border: 'none', color: 'red', cursor: 'pointer' },
  error: { color: 'red' },
};

export default PatientsPage;

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { doctorGetPatients } from '../../services/api';
import { styles } from './doctorStyles';

const MyPatientsPage = () => {
  const [patients, setPatients] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    doctorGetPatients()
      .then(({ data }) => setPatients(data))
      .catch(() => setError('Failed to load patients'));
  }, []);

  return (
    <div style={styles.page}>
      <h3>My Patients</h3>
      {error && <p style={styles.error}>{error}</p>}
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Name</th><th>Age</th><th>Gender</th><th>Diagnosis</th><th>Status</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((p) => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>{p.age}</td>
              <td>{p.gender}</td>
              <td>{p.diagnosis || '—'}</td>
              <td><span style={styles.statusBadge(p.status)}>{p.status}</span></td>
              <td>
                <button style={styles.secondaryBtn} onClick={() => navigate(`/doctor/patients/${p._id}`)}>
                  View Details
                </button>
              </td>
            </tr>
          ))}
          {patients.length === 0 && (
            <tr><td colSpan="6" style={styles.empty}>No patients assigned to you yet.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MyPatientsPage;

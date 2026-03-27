import { useEffect, useState } from 'react';
import { adminGetDoctors } from '../../services/api';
import { styles } from './adminStyles';

const DoctorListPage = () => {
  const [doctors, setDoctors] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    adminGetDoctors()
      .then(({ data }) => setDoctors(data))
      .catch(() => setError('Failed to load doctors'));
  }, []);

  return (
    <div style={styles.page}>
      <h3>All Doctors</h3>
      {error && <p style={styles.error}>{error}</p>}
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Specialization</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map((d) => (
            <tr key={d._id}>
              <td>{d.name}</td>
              <td>{d.email}</td>
              <td>{d.specialization || '—'}</td>
            </tr>
          ))}
          {doctors.length === 0 && (
            <tr><td colSpan="3" style={styles.empty}>No doctors registered yet.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DoctorListPage;

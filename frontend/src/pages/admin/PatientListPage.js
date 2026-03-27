import { useEffect, useState } from 'react';
import { adminGetPatients, adminGetDoctors, adminAssignPatient } from '../../services/api';
import { styles } from './adminStyles';

const PatientListPage = () => {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [assigning, setAssigning] = useState({}); // { [patientId]: doctorId }
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    Promise.all([adminGetPatients(), adminGetDoctors()])
      .then(([pRes, dRes]) => {
        setPatients(pRes.data);
        setDoctors(dRes.data);
      })
      .catch(() => setError('Failed to load data'));
  }, []);

  const handleAssign = async (patientId) => {
    const doctorId = assigning[patientId];
    if (!doctorId) return;
    setError(''); setMessage('');
    try {
      const { data } = await adminAssignPatient(patientId, doctorId);
      setPatients((prev) => prev.map((p) => (p._id === patientId ? data : p)));
      setMessage('Patient assigned successfully.');
    } catch {
      setError('Failed to assign patient');
    }
  };

  return (
    <div style={styles.page}>
      <h3>All Patients</h3>
      {message && <p style={styles.success}>{message}</p>}
      {error && <p style={styles.error}>{error}</p>}
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Name</th><th>Age</th><th>Gender</th><th>Status</th><th>Assigned Doctor</th><th>Assign</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((p) => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>{p.age}</td>
              <td>{p.gender}</td>
              <td>{p.status}</td>
              <td>{p.assignedDoctor?.name || <span style={{ color: '#aaa' }}>Unassigned</span>}</td>
              <td style={{ display: 'flex', gap: '8px' }}>
                <select
                  style={{ ...styles.input, marginBottom: 0, width: '160px' }}
                  value={assigning[p._id] || ''}
                  onChange={(e) => setAssigning({ ...assigning, [p._id]: e.target.value })}
                >
                  <option value="">Select Doctor</option>
                  {doctors.map((d) => (
                    <option key={d._id} value={d._id}>{d.name}</option>
                  ))}
                </select>
                <button style={styles.assignBtn} onClick={() => handleAssign(p._id)}>Assign</button>
              </td>
            </tr>
          ))}
          {patients.length === 0 && (
            <tr><td colSpan="6" style={styles.empty}>No patients found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PatientListPage;

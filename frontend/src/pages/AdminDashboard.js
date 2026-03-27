import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import AddDoctorPage from './admin/AddDoctorPage';
import AddPatientPage from './admin/AddPatientPage';
import DoctorListPage from './admin/DoctorListPage';
import PatientListPage from './admin/PatientListPage';

const TABS = [
  { key: 'doctors', label: 'Doctors' },
  { key: 'patients', label: 'Patients' },
  { key: 'addDoctor', label: '+ Add Doctor' },
  { key: 'addPatient', label: '+ Add Patient' },
];

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('doctors');

  const renderTab = () => {
    switch (activeTab) {
      case 'doctors':    return <DoctorListPage />;
      case 'patients':   return <PatientListPage />;
      case 'addDoctor':  return <AddDoctorPage />;
      case 'addPatient': return <AddPatientPage />;
      default:           return null;
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h2 style={{ margin: 0 }}>Admin Panel</h2>
          <p style={styles.sub}>Logged in as {user?.name} · {user?.role}</p>
        </div>
      </div>

      {/* Tab bar */}
      <div style={styles.tabBar}>
        {TABS.map((t) => (
          <button
            key={t.key}
            style={{ ...styles.tab, ...(activeTab === t.key ? styles.tabActive : {}) }}
            onClick={() => setActiveTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div style={styles.content}>
        {renderTab()}
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '28px', maxWidth: '1100px', margin: '0 auto' },
  header: { marginBottom: '20px' },
  sub: { color: '#888', margin: '4px 0 0', fontSize: '0.9rem' },
  tabBar: { display: 'flex', gap: '4px', borderBottom: '2px solid #e0e0e0', marginBottom: '24px' },
  tab: {
    padding: '10px 20px', background: 'none', border: 'none', cursor: 'pointer',
    fontSize: '0.95rem', color: '#555', borderBottom: '2px solid transparent', marginBottom: '-2px',
  },
  tabActive: { color: '#1a73e8', borderBottom: '2px solid #1a73e8', fontWeight: '600' },
  content: { background: '#fff', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' },
};

export default AdminDashboard;

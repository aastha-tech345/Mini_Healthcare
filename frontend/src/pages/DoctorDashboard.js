import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import MyPatientsPage from './doctor/MyPatientsPage';

const DoctorDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('patients');

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={{ margin: 0 }}>Doctor Panel</h2>
        <p style={styles.sub}>Dr. {user?.name} · {user?.specialization || 'General'}</p>
      </div>

      <div style={styles.tabBar}>
        <button
          style={{ ...styles.tab, ...(activeTab === 'patients' ? styles.tabActive : {}) }}
          onClick={() => setActiveTab('patients')}
        >
          My Patients
        </button>
      </div>

      <div style={styles.content}>
        {activeTab === 'patients' && <MyPatientsPage />}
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
  tabActive: { color: '#0f9d58', borderBottom: '2px solid #0f9d58', fontWeight: '600' },
  content: { background: '#fff', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' },
};

export default DoctorDashboard;

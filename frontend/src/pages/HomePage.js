import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
  const { user } = useAuth();

  return (
    <div style={styles.container}>
      <h1>Hospital Patient Management System</h1>
      <p>Manage patients, track admissions, and streamline hospital workflows.</p>
      {user ? (
        <Link to="/patients" style={styles.btn}>Go to Patients</Link>
      ) : (
        <Link to="/login" style={styles.btn}>Get Started</Link>
      )}
    </div>
  );
};

const styles = {
  container: { textAlign: 'center', padding: '80px 24px' },
  btn: { display: 'inline-block', marginTop: '16px', padding: '12px 28px', background: '#1a73e8', color: '#fff', borderRadius: '4px', textDecoration: 'none', fontSize: '1rem' },
};

export default HomePage;

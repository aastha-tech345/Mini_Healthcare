import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const dashboardLink = user.role === 'admin' ? '/admin' : user.role === 'doctor' ? '/doctor' : '/patients';

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>Hospital PMS</Link>
      <div style={styles.links}>
        <Link to={dashboardLink} style={styles.link}>Dashboard</Link>
        <Link to="/patients" style={styles.link}>Patients</Link>
        <Link to="/profile" style={styles.link}>Profile</Link>
        <span style={styles.role}>{user.role}</span>
        <span style={styles.welcome}>{user.name}</span>
        <button onClick={handleLogout} style={styles.btn}>Logout</button>
      </div>
    </nav>
  );
};

const styles = {
  nav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 24px', background: '#1a73e8', color: '#fff' },
  brand: { color: '#fff', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.2rem' },
  links: { display: 'flex', alignItems: 'center', gap: '16px' },
  link: { color: '#fff', textDecoration: 'none' },
  welcome: { fontSize: '0.9rem', opacity: 0.9 },
  role: { background: 'rgba(255,255,255,0.2)', padding: '2px 8px', borderRadius: '12px', fontSize: '0.75rem', textTransform: 'uppercase' },
  btn: { background: 'transparent', border: '1px solid #fff', color: '#fff', padding: '4px 12px', cursor: 'pointer', borderRadius: '4px' },
};

export default Navbar;

import { Link } from 'react-router-dom';

const UnauthorizedPage = () => (
  <div style={styles.container}>
    <h2>403 - Access Denied</h2>
    <p>You don't have permission to view this page.</p>
    <Link to="/" style={styles.btn}>Go Home</Link>
  </div>
);

const styles = {
  container: { textAlign: 'center', padding: '80px 24px' },
  btn: { display: 'inline-block', marginTop: '16px', padding: '10px 24px', background: '#1a73e8', color: '#fff', borderRadius: '4px', textDecoration: 'none' },
};

export default UnauthorizedPage;

import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <span style={styles.brand}>Budget Tracker</span>
      <div style={styles.right}>
        <span style={styles.name}>Hi, {user?.name}</span>
        <button style={styles.btn} onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

const styles = {
  nav: { background: '#fff', padding: '0 2rem', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', position: 'sticky', top: 0, zIndex: 10 },
  brand: { fontSize: '18px', fontWeight: '700', color: '#2563eb' },
  right: { display: 'flex', alignItems: 'center', gap: '16px' },
  name: { fontSize: '14px', color: '#444' },
  btn: { padding: '7px 16px', background: 'transparent', border: '1px solid #ddd', borderRadius: '8px', fontSize: '13px', cursor: 'pointer' }
};
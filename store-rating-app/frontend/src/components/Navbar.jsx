import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return <header className="navbar"><Link className="brand" to="/">StoreRate</Link><div className="navlinks">{user && <><span>{user.name}</span><Link to="/password">Password</Link><button className="button small" onClick={() => { logout(); navigate('/login'); }}>Logout</button></>}</div></header>;
}

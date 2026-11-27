import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api';
export default function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState('');
  useEffect(() => { api.get(`/admin/users/${id}`).then(({ data }) => setUser(data)).catch(error => setMessage(error.response?.data?.message || 'Could not load user')); }, [id]);
  return <main className="page narrow"><Link className="detail-link" to="/">← Back</Link>{message && <p className="notice">{message}</p>}{user && <section className="panel user-details"><div className="eyebrow">User profile</div><h1>{user.name}</h1><p><strong>Email</strong>{user.email}</p><p><strong>Address</strong>{user.address}</p><p><strong>Role</strong><span className="role-tag">{user.role}</span></p>{user.role === 'owner' && <p><strong>Store rating</strong>{Number(user.average_rating || 0).toFixed(1)}</p>}</section>}</main>;
}

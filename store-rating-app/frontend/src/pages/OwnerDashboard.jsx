import { useEffect, useState } from 'react';
import api from '../services/api';
export default function OwnerDashboard() {
  const [data, setData] = useState({ summary: { average_rating: 0, rating_count: 0 }, ratings: [] });
  const [message, setMessage] = useState('');
  useEffect(() => { api.get('/owner/dashboard').then(result => setData(result.data)).catch(error => setMessage(error.response?.data?.message || 'Could not load dashboard')); }, []);
  return <main className="page"><div className="page-heading"><div><div className="eyebrow">Store owner</div><h1>Ratings dashboard</h1><p className="muted">Customer feedback for your store.</p></div></div>{message && <p className="notice">{message}</p>}<div className="stats-grid"><div className="stat-card"><span>Average rating</span><strong>★ {Number(data.summary.average_rating).toFixed(1)}</strong></div><div className="stat-card"><span>Total ratings</span><strong>{data.summary.rating_count}</strong></div></div><section className="panel"><h2>Customer ratings</h2><div className="table-wrap"><table><thead><tr><th>Customer</th><th>Email</th><th>Rating</th><th>Updated</th></tr></thead><tbody>{data.ratings.map(r => <tr key={r.id}><td>{r.name}</td><td>{r.email}</td><td>{r.rating} / 5</td><td>{new Date(r.updated_at).toLocaleDateString()}</td></tr>)}</tbody></table></div>{!data.ratings.length && <p className="empty">No ratings have been submitted yet.</p>}</section></main>;
}

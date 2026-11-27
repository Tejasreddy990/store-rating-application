import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, stores: 0, ratings: 0 });
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('');
  const [sort, setSort] = useState('name');
  const [order, setOrder] = useState('asc');
  const [tab, setTab] = useState('users');
  const [message, setMessage] = useState('');
  const [userForm, setUserForm] = useState({ name: '', email: '', address: '', password: '', role: 'user' });
  const [storeForm, setStoreForm] = useState({ name: '', email: '', address: '', owner_id: '' });
  const [owners, setOwners] = useState([]);
  const load = async () => {
    try {
      const [statsResult, usersResult, storesResult, ownersResult] = await Promise.all([
        api.get('/admin/dashboard'), api.get('/admin/users', { params: { search, role, sort, order } }), api.get('/admin/stores', { params: { search, sort, order } }), api.get('/admin/users', { params: { role: 'owner' } })
      ]);
      setStats(statsResult.data); setUsers(usersResult.data); setStores(storesResult.data); setOwners(ownersResult.data);
    } catch (error) { setMessage(error.response?.data?.message || 'Could not load dashboard'); }
  };
  useEffect(() => { load(); }, [search, role, sort, order]);
  const createUser = async (e) => {
    e.preventDefault();
    try { await api.post('/admin/users', userForm); setUserForm({ name: '', email: '', address: '', password: '', role: 'user' }); setMessage('User added'); load(); }
    catch (error) { setMessage(error.response?.data?.message || 'Could not add user'); }
  };
  const createStore = async (e) => {
    e.preventDefault();
    try { await api.post('/admin/stores', { ...storeForm, owner_id: storeForm.owner_id || null }); setStoreForm({ name: '', email: '', address: '', owner_id: '' }); setMessage('Store added'); load(); }
    catch (error) { setMessage(error.response?.data?.message || 'Could not add store'); }
  };
  const toggleSort = (field) => { if (sort === field) setOrder(order === 'asc' ? 'desc' : 'asc'); else { setSort(field); setOrder('asc'); } };
  return <main className="page"><div className="page-heading"><div><div className="eyebrow">Admin panel</div><h1>Overview</h1><p className="muted">Manage your users, stores and ratings.</p></div><button className="button" onClick={load}>Refresh</button></div><div className="stats-grid"><div className="stat-card"><span>Total users</span><strong>{stats.users}</strong></div><div className="stat-card"><span>Total stores</span><strong>{stats.stores}</strong></div><div className="stat-card"><span>Ratings submitted</span><strong>{stats.ratings}</strong></div></div><section className="panel"><div className="tabs"><button className={tab === 'users' ? 'active' : ''} onClick={() => setTab('users')}>Users</button><button className={tab === 'stores' ? 'active' : ''} onClick={() => setTab('stores')}>Stores</button><button className={tab === 'addUser' ? 'active' : ''} onClick={() => setTab('addUser')}>Add user</button><button className={tab === 'addStore' ? 'active' : ''} onClick={() => setTab('addStore')}>Add store</button></div>{message && <p className="notice">{message}</p>}{tab === 'users' && <><div className="filter-row"><input placeholder="Search name, email or address" value={search} onChange={e => setSearch(e.target.value)} /><select value={role} onChange={e => setRole(e.target.value)}><option value="">All roles</option><option value="admin">Admin</option><option value="user">User</option><option value="owner">Store Owner</option></select><select value={sort} onChange={e => setSort(e.target.value)}><option value="name">Name</option><option value="email">Email</option><option value="address">Address</option><option value="role">Role</option></select><button className="button outline" onClick={() => setOrder(order === 'asc' ? 'desc' : 'asc')}>{order === 'asc' ? 'Ascending' : 'Descending'}</button></div><div className="table-wrap"><table><thead><tr><th onClick={() => toggleSort('name')}>Name ↕</th><th onClick={() => toggleSort('email')}>Email ↕</th><th>Address</th><th onClick={() => toggleSort('role')}>Role ↕</th></tr></thead><tbody>{users.map(u => <tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.address}</td><td><span className="role-tag">{u.role}</span><Link className="detail-link" to={`/users/${u.id}`}>Details</Link></td></tr>)}</tbody></table></div></>}{tab === 'stores' && <><div className="filter-row"><input placeholder="Search store" value={search} onChange={e => setSearch(e.target.value)} /><select value={sort} onChange={e => setSort(e.target.value)}><option value="name">Name</option><option value="email">Email</option><option value="address">Address</option></select><button className="button outline" onClick={() => setOrder(order === 'asc' ? 'desc' : 'asc')}>{order === 'asc' ? 'Ascending' : 'Descending'}</button></div><div className="table-wrap"><table><thead><tr><th>Name</th><th>Email</th><th>Address</th><th>Average</th><th>Ratings</th></tr></thead><tbody>{stores.map(s => <tr key={s.id}><td>{s.name}</td><td>{s.email}</td><td>{s.address}</td><td>{Number(s.average_rating).toFixed(1)}</td><td>{s.rating_count}</td></tr>)}</tbody></table></div></>}{tab === 'addUser' && <form className="form-grid" onSubmit={createUser}><input placeholder="Full name (20-60 characters)" minLength="20" maxLength="60" value={userForm.name} onChange={e => setUserForm({ ...userForm, name: e.target.value })} required /><input placeholder="Email" type="email" value={userForm.email} onChange={e => setUserForm({ ...userForm, email: e.target.value })} required /><input placeholder="Address" maxLength="400" value={userForm.address} onChange={e => setUserForm({ ...userForm, address: e.target.value })} required /><input placeholder="Password" type="password" minLength="8" maxLength="16" value={userForm.password} onChange={e => setUserForm({ ...userForm, password: e.target.value })} required /><select value={userForm.role} onChange={e => setUserForm({ ...userForm, role: e.target.value })}><option value="user">Normal User</option><option value="admin">Admin</option><option value="owner">Store Owner</option></select><button className="button">Add user</button></form>}{tab === 'addStore' && <form className="form-grid" onSubmit={createStore}><input placeholder="Store name" value={storeForm.name} onChange={e => setStoreForm({ ...storeForm, name: e.target.value })} required /><input placeholder="Store email" type="email" value={storeForm.email} onChange={e => setStoreForm({ ...storeForm, email: e.target.value })} required /><input placeholder="Store address" maxLength="400" value={storeForm.address} onChange={e => setStoreForm({ ...storeForm, address: e.target.value })} required /><select value={storeForm.owner_id} onChange={e => setStoreForm({ ...storeForm, owner_id: e.target.value })}><option value="">No owner linked</option>{owners.map(owner => <option key={owner.id} value={owner.id}>{owner.name} ({owner.email})</option>)}</select><button className="button">Add store</button></form>}</section></main>;
}

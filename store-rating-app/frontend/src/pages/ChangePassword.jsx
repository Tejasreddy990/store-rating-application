import { useState } from 'react';
import api from '../services/api';
export default function ChangePassword() {
  const [form, setForm] = useState({ currentPassword: '', newPassword: '' });
  const [message, setMessage] = useState('');
  const submit = async (e) => { e.preventDefault(); try { const { data } = await api.put('/auth/password', form); setMessage(data.message); setForm({ currentPassword: '', newPassword: '' }); } catch (error) { setMessage(error.response?.data?.message || 'Password update failed'); } };
  return <main className="page narrow"><div className="page-heading"><div><div className="eyebrow">Account</div><h1>Change password</h1></div></div><form className="panel form-stack" onSubmit={submit}><label>Current password</label><input type="password" value={form.currentPassword} onChange={e => setForm({ ...form, currentPassword: e.target.value })} required /><label>New password</label><input type="password" minLength="8" maxLength="16" value={form.newPassword} onChange={e => setForm({ ...form, newPassword: e.target.value })} required /><p className="hint">8–16 characters, with an uppercase letter and special character.</p><button className="button">Update password</button>{message && <p className="notice">{message}</p>}</form></main>;
}

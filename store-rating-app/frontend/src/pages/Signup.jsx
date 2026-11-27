import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', address: '', password: '' });
  const [message, setMessage] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/signup', form);
      login(data);
      navigate('/');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Signup failed');
    }
  };
  return <div className="auth-page"><form className="auth-card" onSubmit={submit}><div className="eyebrow">Create account</div><h1>Join StoreRate</h1><p className="muted">Rate stores and find customer favorites.</p><label>Name</label><input name="name" minLength="20" maxLength="60" value={form.name} onChange={update} required /><label>Email</label><input name="email" type="email" value={form.email} onChange={update} required /><label>Address</label><textarea name="address" maxLength="400" value={form.address} onChange={update} required /><label>Password</label><input name="password" type="password" minLength="8" maxLength="16" value={form.password} onChange={update} required /><p className="hint">8–16 characters, with an uppercase letter and special character.</p><button className="button full">Create account</button>{message && <p className="error">{message}</p>}<p className="auth-footer">Already have an account? <Link to="/login">Sign in</Link></p></form></div>;
}

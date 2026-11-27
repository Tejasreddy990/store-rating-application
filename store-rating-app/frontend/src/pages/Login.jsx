import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', form);
      login(data);
      navigate('/');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Login failed');
    }
  };
  return <div className="auth-page"><form className="auth-card" onSubmit={submit}><div className="eyebrow">Welcome back</div><h1>Sign in</h1><p className="muted">Access your StoreRate account.</p><label>Email</label><input name="email" type="email" value={form.email} onChange={update} required /><label>Password</label><input name="password" type="password" value={form.password} onChange={update} required /><button className="button full">Login</button>{message && <p className="error">{message}</p>}<p className="auth-footer">New here? <Link to="/signup">Create an account</Link></p></form></div>;
}

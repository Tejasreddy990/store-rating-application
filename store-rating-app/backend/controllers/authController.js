import pool from '../config/db.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { validateName, validateAddress, validateEmail, validatePassword } from '../utils/validators.js';

const makeToken = (user) => jwt.sign({ id: user.id, role: user.role, store_id: user.store_id }, process.env.JWT_SECRET, { expiresIn: '1d' });

export const signup = async (req, res) => {
  try {
    const { name, email, address, password } = req.body;
    if (!validateName(name)) return res.status(400).json({ message: 'Name must be between 20 and 60 characters' });
    if (!validateAddress(address)) return res.status(400).json({ message: 'Address must be 400 characters or less' });
    if (!validateEmail(email)) return res.status(400).json({ message: 'Enter a valid email' });
    if (!validatePassword(password)) return res.status(400).json({ message: 'Password must be 8-16 characters with uppercase and special character' });
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length) return res.status(409).json({ message: 'Email already registered' });
    const hashed = await bcrypt.hash(password, 10);
    const [result] = await pool.query('INSERT INTO users (name,email,address,password,role) VALUES (?,?,?,?,?)', [name, email, address, hashed, 'user']);
    const user = { id: result.insertId, name, email, address, role: 'user', store_id: null };
    res.status(201).json({ token: makeToken(user), user });
  } catch (error) {
    res.status(500).json({ message: 'Signup failed' });
  }
};


export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (!rows.length || !(await bcrypt.compare(password, rows[0].password))) return res.status(401).json({ message: 'Invalid email or password' });
    const user = rows[0];
    res.json({ token: makeToken(user), user: { id: user.id, name: user.name, email: user.email, address: user.address, role: user.role, store_id: user.store_id } });
  } catch {
    res.status(500).json({ message: 'Login failed' });
  }
};


export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!validatePassword(newPassword)) return res.status(400).json({ message: 'New password must be 8-16 characters with uppercase and special character' });
    const [rows] = await pool.query('SELECT password FROM users WHERE id = ?', [req.user.id]);
    if (!rows.length || !(await bcrypt.compare(currentPassword, rows[0].password))) return res.status(400).json({ message: 'Current password is incorrect' });
    const hashed = await bcrypt.hash(newPassword, 10);
    await pool.query('UPDATE users SET password = ? WHERE id = ?', [hashed, req.user.id]);
    res.json({ message: 'Password updated' });
  } catch {
    res.status(500).json({ message: 'Password update failed' });
  }
};

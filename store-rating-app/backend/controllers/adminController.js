import pool from '../config/db.js';
import bcrypt from 'bcryptjs';
import { validateName, validateAddress, validateEmail, validatePassword } from '../utils/validators.js';


export const dashboard = async (req, res) => {
  try {
    const [[users]] = await pool.query('SELECT COUNT(*) AS total FROM users');
    const [[stores]] = await pool.query('SELECT COUNT(*) AS total FROM stores');
    const [[ratings]] = await pool.query('SELECT COUNT(*) AS total FROM ratings');
    res.json({ users: users.total, stores: stores.total, ratings: ratings.total });
  } catch {
    res.status(500).json({ message: 'Dashboard failed to load' });
  }
};


export const getUsers = async (req, res) => {
  try {
    const { search = '', role = '', sort = 'name', order = 'asc' } = req.query;
    const allowedSort = ['name', 'email', 'address', 'role'];
    const sortBy = allowedSort.includes(sort) ? sort : 'name';
    const sortOrder = order.toLowerCase() === 'desc' ? 'DESC' : 'ASC';
    const [rows] = await pool.query(`SELECT id,name,email,address,role,store_id FROM users WHERE (name LIKE ? OR email LIKE ? OR address LIKE ?) AND (? = '' OR role = ?) ORDER BY ${sortBy} ${sortOrder}`, [`%${search}%`, `%${search}%`, `%${search}%`, role, role]);
    res.json(rows);
  } catch {
    res.status(500).json({ message: 'Could not load users' });
  }
};


export const createUser = async (req, res) => {
  try {
    const { name, email, address, password, role = 'user' } = req.body;
    if (!validateName(name)) return res.status(400).json({ message: 'Name must be between 20 and 60 characters' });
    if (!validateAddress(address)) return res.status(400).json({ message: 'Address must be 400 characters or less' });
    if (!validateEmail(email)) return res.status(400).json({ message: 'Enter a valid email' });
    if (!validatePassword(password)) return res.status(400).json({ message: 'Password must be 8-16 characters with uppercase and special character' });
    if (!['admin', 'user', 'owner'].includes(role)) return res.status(400).json({ message: 'Invalid role' });
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length) return res.status(409).json({ message: 'Email already registered' });
    const hashed = await bcrypt.hash(password, 10);
    const [result] = await pool.query('INSERT INTO users (name,email,address,password,role) VALUES (?,?,?,?,?)', [name, email, address, hashed, role]);
    res.status(201).json({ id: result.insertId, name, email, address, role });
  } catch {
    res.status(500).json({ message: 'Could not create user' });
  }
};


export const getStores = async (req, res) => {
  try {
    const { search = '', sort = 'name', order = 'asc' } = req.query;
    const allowedSort = ['name', 'email', 'address'];
    const sortBy = allowedSort.includes(sort) ? sort : 'name';
    const sortOrder = order.toLowerCase() === 'desc' ? 'DESC' : 'ASC';
    const [rows] = await pool.query(`SELECT s.id,s.name,s.email,s.address,s.owner_id,COALESCE(AVG(r.rating),0) AS average_rating,COUNT(r.id) AS rating_count FROM stores s LEFT JOIN ratings r ON r.store_id=s.id WHERE s.name LIKE ? OR s.email LIKE ? OR s.address LIKE ? GROUP BY s.id ORDER BY ${sortBy} ${sortOrder}`, [`%${search}%`, `%${search}%`, `%${search}%`]);
    res.json(rows);
  } catch {
    res.status(500).json({ message: 'Could not load stores' });
  }
};


export const createStore = async (req, res) => {
  try {
    const { name, email, address, owner_id = null } = req.body;
    if (!name?.trim() || !validateEmail(email) || !validateAddress(address)) return res.status(400).json({ message: 'Store name, valid email and address are required' });
    if (owner_id) {
      const [owner] = await pool.query('SELECT id FROM users WHERE id = ? AND role = ?', [owner_id, 'owner']);
      if (!owner.length) return res.status(400).json({ message: 'Selected store owner does not exist' });
    }
    const [result] = await pool.query('INSERT INTO stores (name,email,address,owner_id) VALUES (?,?,?,?)', [name.trim(), email, address, owner_id]);
    if (owner_id) await pool.query('UPDATE users SET store_id = ? WHERE id = ?', [result.insertId, owner_id]);
    res.status(201).json({ id: result.insertId, name, email, address, owner_id });
  } catch {
    res.status(500).json({ message: 'Could not create store' });
  }
};


export const getUserDetails = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id,name,email,address,role,store_id FROM users WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'User not found' });
    if (rows[0].role === 'owner' && rows[0].store_id) {
      const [[rating]] = await pool.query('SELECT COALESCE(AVG(rating),0) AS average_rating FROM ratings WHERE store_id = ?', [rows[0].store_id]);
      rows[0].average_rating = rating.average_rating;
    }
    res.json(rows[0]);
  } catch {
    res.status(500).json({ message: 'Could not load user' });
  }
};

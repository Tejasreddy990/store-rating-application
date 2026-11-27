import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import pool from './config/db.js';
dotenv.config();
const name = process.env.ADMIN_NAME;
const email = process.env.ADMIN_EMAIL;
const address = process.env.ADMIN_ADDRESS;
const password = process.env.ADMIN_PASSWORD;
if (!name || !email || !address || !password) {
  console.log('Set ADMIN_NAME, ADMIN_EMAIL, ADMIN_ADDRESS and ADMIN_PASSWORD in .env first');
  process.exit(1);
}
const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
if (existing.length) {
  console.log('Admin account already exists');
} else {
  const hashed = await bcrypt.hash(password, 10);
  await pool.query('INSERT INTO users (name,email,address,password,role) VALUES (?,?,?,?,?)', [name, email, address, hashed, 'admin']);
  console.log('Admin account created');
}
await pool.end();

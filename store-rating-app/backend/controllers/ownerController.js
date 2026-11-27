import pool from '../config/db.js';

export const ownerDashboard = async (req, res) => {
  try {
    if (!req.user.store_id) return res.status(404).json({ message: 'No store is linked to this account' });
    const [[summary]] = await pool.query('SELECT COALESCE(AVG(r.rating),0) AS average_rating,COUNT(r.id) AS rating_count FROM ratings r WHERE r.store_id = ?', [req.user.store_id]);
    const [ratings] = await pool.query('SELECT u.id,u.name,u.email,r.rating,r.updated_at FROM ratings r JOIN users u ON u.id=r.user_id WHERE r.store_id=? ORDER BY r.updated_at DESC', [req.user.store_id]);
    res.json({ summary, ratings });
  } catch {
    res.status(500).json({ message: 'Could not load owner dashboard' });
  }
};

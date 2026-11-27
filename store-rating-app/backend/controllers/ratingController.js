import pool from '../config/db.js';

export const saveRating = async (req, res) => {
  try {
    const rating = Number(req.body.rating);
    const storeId = Number(req.params.storeId);
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    const [stores] = await pool.query('SELECT id FROM stores WHERE id = ?', [storeId]);
    if (!stores.length) return res.status(404).json({ message: 'Store not found' });
    await pool.query('INSERT INTO ratings (user_id,store_id,rating) VALUES (?,?,?) ON DUPLICATE KEY UPDATE rating=VALUES(rating)', [req.user.id, storeId, rating]);
    res.json({ message: 'Rating saved' });
  } catch {
    res.status(500).json({ message: 'Could not save rating' });
  }
};

import pool from '../config/db.js';

export const listStores = async (req, res) => {
  try {
    const { search = '', sort = 'name', order = 'asc' } = req.query;
    const allowedSort = ['name', 'address'];
    const sortBy = allowedSort.includes(sort) ? sort : 'name';
    const sortOrder = order.toLowerCase() === 'desc' ? 'DESC' : 'ASC';
    const [rows] = await pool.query(`SELECT s.id,s.name,s.address,COALESCE(AVG(r.rating),0) AS average_rating,COUNT(r.id) AS rating_count,ur.rating AS user_rating FROM stores s LEFT JOIN ratings r ON r.store_id=s.id LEFT JOIN ratings ur ON ur.store_id=s.id AND ur.user_id=? WHERE s.name LIKE ? OR s.address LIKE ? GROUP BY s.id,ur.rating ORDER BY ${sortBy} ${sortOrder}`, [req.user.id, `%${search}%`, `%${search}%`]);
    res.json(rows);
  } catch {
    res.status(500).json({ message: 'Could not load stores' });
  }
};

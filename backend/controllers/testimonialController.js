const pool = require('../config/db');

// GET /api/testimonials
const getAll = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM testimonials WHERE is_active = 1 ORDER BY created_at DESC'
    );
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Get testimonials error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// POST /api/testimonials — publik (kirim feedback & tampil ke testimoni)
const create = async (req, res) => {
  try {
    const customerName = String(req.body.customer_name || '').trim();
    const roleTitle = String(req.body.role_title || '').trim() || 'Pelanggan';
    const message = String(req.body.message || '').trim();
    const avatarUrl = req.body.avatar_url ? String(req.body.avatar_url).trim() : null;
    const parsedRating = parseInt(req.body.rating, 10);
    const rating = Number.isFinite(parsedRating) ? Math.min(5, Math.max(1, parsedRating)) : 5;

    if (customerName.length < 2 || message.length < 3) {
      return res.status(400).json({
        success: false,
        message: 'Nama minimal 2 karakter dan feedback minimal 3 karakter.',
      });
    }

    const [result] = await pool.query(
      'INSERT INTO testimonials (customer_name, role_title, avatar_url, message, rating) VALUES (?, ?, ?, ?, ?)',
      [customerName.slice(0, 100), roleTitle.slice(0, 100), avatarUrl, message.slice(0, 1000), rating]
    );

    const [rows] = await pool.query('SELECT * FROM testimonials WHERE id = ?', [result.insertId]);

    res.status(201).json({
      success: true,
      message: 'Terima kasih! Feedback Anda berhasil dikirim dan langsung tampil di testimoni.',
      data: rows[0] || {
        id: result.insertId,
        customer_name: customerName,
        role_title: roleTitle,
        avatar_url: avatarUrl,
        message,
        rating,
        is_active: 1,
      },
    });
  } catch (error) {
    console.error('Create testimonial error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// DELETE /api/testimonials/:id — admin only
const remove = async (req, res) => {
  try {
    const [result] = await pool.query('UPDATE testimonials SET is_active = 0 WHERE id = ?', [req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Testimoni tidak ditemukan.' });
    }

    res.json({ success: true, message: 'Testimoni berhasil dihapus.' });
  } catch (error) {
    console.error('Delete testimonial error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

module.exports = { getAll, create, remove };

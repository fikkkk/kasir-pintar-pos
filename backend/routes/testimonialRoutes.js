const express = require('express');
const router = express.Router();
const { getAll, create, remove } = require('../controllers/testimonialController');
const { verifyToken, authorizeRoles } = require('../middleware/auth');

// Public
router.get('/', getAll);
router.post('/', create);

// Admin only
router.delete('/:id', verifyToken, authorizeRoles('admin'), remove);

module.exports = router;

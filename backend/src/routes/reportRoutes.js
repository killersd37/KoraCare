const express = require('express');
const router = express.Router();
const { getStats } = require('../controllers/reportController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.get('/stats', protect, authorize('Admin', 'Supervisor', 'Partner', 'Donor'), getStats);

module.exports = router;

const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  getAllIdeas,
  approveIdea,
  rejectIdea,
  deleteIdea,
  getDashboardStats,
} = require('../controllers/adminController');

router.get('/ideas', protect, authorize(['admin']), getAllIdeas);
router.put('/approve/:id', protect, authorize(['admin']), approveIdea);
router.put('/reject/:id', protect, authorize(['admin']), rejectIdea);
router.delete('/delete/:id', protect, authorize(['admin']), deleteIdea);
router.get('/stats', protect, authorize(['admin']), getDashboardStats);

module.exports = router;

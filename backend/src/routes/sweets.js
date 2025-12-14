const express = require('express');
const router = express.Router();
const {
  getAllSweets,
  getSweet,
  createSweet,
  updateSweet,
  deleteSweet,
  searchSweets,
  purchaseSweet,
  restockSweet
} = require('../controllers/sweetController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', getAllSweets);
router.get('/search', searchSweets);
router.get('/:id', getSweet);

// Protected routes
router.post('/', protect, authorize('admin'), createSweet);
router.put('/:id', protect, authorize('admin'), updateSweet);
router.delete('/:id', protect, authorize('admin'), deleteSweet);
router.post('/:id/purchase', protect, purchaseSweet);
router.post('/:id/restock', protect, authorize('admin'), restockSweet);

module.exports = router;
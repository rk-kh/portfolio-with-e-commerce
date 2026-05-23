const express = require('express');
const router = express.Router();
const { createOrder, getOrders, updateOrderStatus, markRead, deleteOrder } = require('../controllers/orderController');
const { protect } = require('../middleware/auth');

router.post('/', createOrder);
router.get('/', protect, getOrders);
router.patch('/:id/status', protect, updateOrderStatus);
router.patch('/:id/read', protect, markRead);
router.delete('/:id', protect, deleteOrder);

module.exports = router;

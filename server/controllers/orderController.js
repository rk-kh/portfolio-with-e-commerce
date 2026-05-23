const Order = require('../models/Order');

// POST /api/orders - Create new order
const createOrder = async (req, res) => {
  try {
    const order = await Order.create(req.body);
    res.status(201).json({ message: 'Order submitted successfully!', order });
  } catch (err) {
    res.status(400).json({ message: 'Failed to submit order', error: err.message });
  }
};

// GET /api/orders - Get all orders (admin)
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// PATCH /api/orders/:id/status - Update order status
const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status, isRead: true }, { new: true });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// PATCH /api/orders/:id/read - Mark as read
const markRead = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { isRead: true }, { new: true });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// DELETE /api/orders/:id
const deleteOrder = async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: 'Order deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { createOrder, getOrders, updateOrderStatus, markRead, deleteOrder };

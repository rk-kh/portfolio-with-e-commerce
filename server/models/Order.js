const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  projectName: { type: String, required: true },
  customerName: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  description: { type: String, required: true },
  paymentMethod: { type: String, enum: ['cash_on_delivery', 'bank_transfer', 'easypaisa', 'jazzcash'], default: 'cash_on_delivery' },
  basePrice: { type: String },
  status: { type: String, enum: ['pending', 'reviewing', 'confirmed', 'in_progress', 'completed', 'cancelled'], default: 'pending' },
  isRead: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);

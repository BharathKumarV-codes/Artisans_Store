const express = require('express');
const router  = express.Router();
const Order   = require('../models/Order');
const { protect, adminOnly } = require('../middleware/auth');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private (logged-in customers)
router.post('/', protect, async (req, res) => {
  try {
    const { items, totalAmount } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No order items' });
    }

    const order = new Order({
      user:        req.user._id,   // always comes from the verified JWT
      items,
      totalAmount,
    });

    const createdOrder = await order.save();
    // Populate product details for the response
    await createdOrder.populate('user', 'name email');
    res.status(201).json(createdOrder);
  } catch (err) {
    console.error('Order creation failed:', err);
    res.status(500).json({ message: 'Server Error' });
  }
});

// @desc    Get logged-in user's orders
// @route   GET /api/orders/myorders
// @access  Private
router.get('/myorders', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// @desc    Get ALL orders (admin only)
// @route   GET /api/orders
// @access  Admin
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// @desc    Update order status (admin only)
// @route   PUT /api/orders/:id/status
// @access  Admin
router.put('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    order.status = status;
    await order.save();
    await order.populate('user', 'name email');
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// @desc    Delete order (admin only)
// @route   DELETE /api/orders/:id
// @access  Admin
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    await order.deleteOne();
    res.json({ message: 'Order removed successfully' });
  } catch (err) {
    console.error('Delete order error:', err);
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;

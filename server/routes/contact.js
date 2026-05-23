const express = require('express');
const router = express.Router();
const { createContact, getContacts, markRead, deleteContact } = require('../controllers/contactController');
const { protect } = require('../middleware/auth');

router.post('/', createContact);
router.get('/', protect, getContacts);
router.patch('/:id/read', protect, markRead);
router.delete('/:id', protect, deleteContact);

module.exports = router;

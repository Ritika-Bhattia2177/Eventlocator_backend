const express = require('express');
const {
  createEvent,
  getAllEvents,
  getEvent,
  updateEvent,
  deleteEvent,
} = require('../controllers/eventController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getAllEvents);
router.get('/:id', getEvent);
router.post('/', protect, createEvent);
router.patch('/:id', protect, updateEvent);
router.delete('/:id', protect, deleteEvent);

module.exports = router;

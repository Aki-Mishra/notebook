const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware'); // Import protection
const { register, login, getProfile, updateProfile } = require('../controllers/authController');

// Public Routes
router.post('/register', register);
router.post('/login', login);

// Protected Routes (Only logged-in users can access these)
router.get('/profile', auth, getProfile);
router.put('/profile', auth, updateProfile);

module.exports = router;
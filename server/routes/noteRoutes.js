const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware'); // Protects these routes
const { getNotes, createNote, deleteNote, updateNote } = require('../controllers/noteController');

// Route: GET /api/notes (Fetch all notes for logged-in user)
router.get('/', auth, getNotes);

// Route: POST /api/notes (Create a new note)
router.post('/', auth, createNote);

// Route: DELETE /api/notes/:id (Delete a specific note)
router.delete('/:id', auth, deleteNote);

// for updating note
router.put('/:id', auth, updateNote);

module.exports = router;
const express = require('express');
const router = express.Router();
const {
  createIdea,
  getIdeas,
  getIdeaById,
  updateIdea,
  deleteIdea,
  likeIdea,
  addComment,
  requestCollaboration,
  respondToCollaboration,
  getUserIdeas,
} = require('../controllers/ideaController');
const { protect } = require('../middleware/auth');

router.post('/', protect, createIdea);
router.get('/', getIdeas);
router.get('/user/:userId', getUserIdeas);
router.get('/:id', getIdeaById);
router.put('/:id', protect, updateIdea);
router.delete('/:id', protect, deleteIdea);
router.put('/like/:id', protect, likeIdea);
router.post('/comment/:id', protect, addComment);
router.post('/collaborate/:id', protect, requestCollaboration);
router.put('/collaborate/respond/:ideaId/:requestId', protect, respondToCollaboration);

module.exports = router;

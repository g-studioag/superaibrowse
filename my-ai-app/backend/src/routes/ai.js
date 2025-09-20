const express = require('express');
const { getAiResponse } = require('../controllers/aiController');
const { protect } = require('../middlewares/authMiddleware');
const { validatePrompt } = require('../middlewares/validationMiddleware');

const router = express.Router();

// All routes in this file are protected
router.use(protect);

router.post('/', validatePrompt, getAiResponse);

module.exports = router;

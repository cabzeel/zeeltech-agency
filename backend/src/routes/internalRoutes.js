const express = require('express');
const router = express.Router();
const { publishScheduledBlogs } = require('../controllers/schedulerController');

router.get('/publish-scheduled', publishScheduledBlogs);

module.exports = router;

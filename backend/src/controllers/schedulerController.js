const crypto = require('crypto');
const Blog = require('../models/Blog');

exports.publishScheduledBlogs = async (req, res, next) => {
  try {
    const configuredSecret = process.env.CRON_SECRET;
    if (!configuredSecret) {
      const error = new Error('Scheduled publishing is not configured');
      error.statusCode = 503;
      return next(error);
    }

    const supplied = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
    const expectedBuffer = Buffer.from(configuredSecret);
    const suppliedBuffer = Buffer.from(supplied);
    if (expectedBuffer.length !== suppliedBuffer.length || !crypto.timingSafeEqual(expectedBuffer, suppliedBuffer)) {
      const error = new Error('Unauthorized scheduler request');
      error.statusCode = 401;
      return next(error);
    }

    const now = new Date();
    const due = await Blog.find({ status: 'scheduled', scheduledAt: { $lte: now } }).select('_id');
    const ids = due.map(item => item._id);
    if (ids.length) {
      await Blog.updateMany(
        { _id: { $in: ids }, status: 'scheduled', scheduledAt: { $lte: now } },
        { $set: { status: 'published', publishedAt: now }, $unset: { scheduledAt: 1 } }
      );
    }
    res.status(200).json({ success: true, checkedAt: now, publishedCount: ids.length });
  } catch (error) { next(error); }
};

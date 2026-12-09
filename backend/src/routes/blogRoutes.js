const express = require('express');
const router = express.Router();
const { createBlog, getBlogs, getAdminBlogs, getBlog, getBlogBySlug, getBlogRevisions, restoreBlogRevision, updateBlog, deleteBlog } = require('../controllers/blogController');
const { verifyToken } = require('../middleware/protect');
const authorize = require('../middleware/authorize');

// Public routes only expose published content.
router.get('/', getBlogs);

// Protected editorial listing includes drafts and archived posts.
router.get('/admin', verifyToken, authorize('posts', 'read'), getAdminBlogs);
router.get('/:id/revisions', verifyToken, authorize('posts', 'read'), getBlogRevisions);
router.post('/:id/revisions/:revisionId/restore', verifyToken, authorize('posts', 'update'), restoreBlogRevision);
router.get('/slug/:slug', getBlogBySlug);
router.get('/:id', getBlog);

// Protected
router.post('/', verifyToken, authorize('posts', 'create'), createBlog);
router.put('/:id', verifyToken, authorize('posts', 'update'), updateBlog);
router.delete('/:id', verifyToken, authorize('posts', 'delete'), deleteBlog);

module.exports = router;

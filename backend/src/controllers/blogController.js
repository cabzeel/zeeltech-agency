const Blog = require('../models/Blog');
const Notification = require('../models/Notification');
const slugify = require('../utils/slugify');

const calcReadTime = (content) => Math.ceil(content.split(/\s+/).length / 200);

exports.createBlog = async (req, res, next) => {
  try {
    req.body.author = req.user._id;
    if (!req.body.slug) req.body.slug = slugify(req.body.title);
    if (req.body.content) req.body.readTime = calcReadTime(req.body.content);
    if (req.body.status === 'published') req.body.publishedAt = new Date();
    if (req.body.status !== 'scheduled') req.body.scheduledAt = null;
    if (req.body.status === 'scheduled' && !req.body.scheduledAt) {
      const e = new Error('Choose a publication date and time'); e.statusCode = 400; return next(e);
    }
    const blog = await Blog.create(req.body);
    res.status(201).json({ success: true, data: blog });
  } catch (error) { next(error); }
};

const listBlogs = async (req, res, next, publicOnly = false) => {
  try {
    const { status, category, isFeatured, page = 1, limit = 10, search } = req.query;
    const filter = publicOnly ? { status: 'published' } : {};
    if (!publicOnly && status) filter.status = status;
    if (category) filter.category = category;
    if (isFeatured !== undefined) filter.isFeatured = isFeatured === 'true';
    if (search) filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { excerpt: { $regex: search, $options: 'i' } },
    ];
    const skip = (Number(page) - 1) * Number(limit);
    const total = await Blog.countDocuments(filter);
    const blogs = await Blog.find(filter)
      .populate('author', 'username email')
      .populate('category', 'name slug')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));
    res.status(200).json({
      success: true, count: blogs.length, total,
      pages: Math.ceil(total / limit), currentPage: Number(page), data: blogs,
    });
  } catch (error) { next(error); }
};

exports.getBlogs = (req, res, next) => listBlogs(req, res, next, true);
exports.getAdminBlogs = (req, res, next) => listBlogs(req, res, next, false);

exports.getBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findOne({ _id: req.params.id, status: 'published' })
      .populate('author', 'username email')
      .populate('category', 'name slug')
      .populate({ path: 'comments', match: { status: 'approved' } });
    if (!blog) { const e = new Error('Blog not found'); e.statusCode = 404; return next(e); }
    blog.views += 1;
    await blog.save();
    res.status(200).json({ success: true, data: blog });
  } catch (error) { next(error); }
};

exports.getBlogBySlug = async (req, res, next) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug, status: 'published' })
      .populate('author', 'username email')
      .populate('category', 'name slug')
      .populate({ path: 'comments', match: { status: 'approved' } });
    if (!blog) { const e = new Error('Blog not found'); e.statusCode = 404; return next(e); }
    blog.views += 1;
    await blog.save();
    res.status(200).json({ success: true, data: blog });
  } catch (error) { next(error); }
};

exports.updateBlog = async (req, res, next) => {
  try {
    const existing = await Blog.findById(req.params.id);
    if (!existing) { const e = new Error('Blog not found'); e.statusCode = 404; return next(e); }
    if (req.body.title && !req.body.slug) req.body.slug = slugify(req.body.title);
    if (req.body.content) req.body.readTime = calcReadTime(req.body.content);
    if (req.body.status === 'scheduled' && !req.body.scheduledAt && !existing.scheduledAt) {
      const e = new Error('Choose a publication date and time'); e.statusCode = 400; return next(e);
    }
    if (req.body.status === 'published' && existing.status !== 'published') req.body.publishedAt = new Date();
    if (req.body.status && req.body.status !== 'scheduled') req.body.scheduledAt = null;
    const contentChanged = ['title', 'excerpt', 'content', 'coverImage'].some(
      key => req.body[key] !== undefined && req.body[key] !== existing[key]
    );
    if (contentChanged) {
      existing.revisions.push({ title: existing.title, excerpt: existing.excerpt, content: existing.content,
        coverImage: existing.coverImage, editedBy: req.user._id, editedAt: new Date() });
      if (existing.revisions.length > 20) existing.revisions.shift();
      await existing.save();
    }
    const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.status(200).json({ success: true, data: blog });
  } catch (error) { next(error); }
};

exports.getBlogRevisions = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id).select('revisions');
    if (!blog) { const e = new Error('Blog not found'); e.statusCode = 404; return next(e); }
    res.status(200).json({ success: true, count: blog.revisions.length, data: blog.revisions });
  } catch (error) { next(error); }
};

exports.deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) { const e = new Error('Blog not found'); e.statusCode = 404; return next(e); }
    res.status(200).json({ success: true, message: 'Blog deleted successfully' });
  } catch (error) { next(error); }
};


exports.restoreBlogRevision = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) { const e = new Error('Blog not found'); e.statusCode = 404; return next(e); }
    const revision = blog.revisions.id(req.params.revisionId);
    if (!revision) { const e = new Error('Revision not found'); e.statusCode = 404; return next(e); }
    const restored = {
      title: revision.title, excerpt: revision.excerpt,
      content: revision.content, coverImage: revision.coverImage
    };

    blog.revisions.push({
      title: blog.title, excerpt: blog.excerpt, content: blog.content,
      coverImage: blog.coverImage, editedBy: req.user._id, editedAt: new Date()
    });
    if (blog.revisions.length > 20) blog.revisions.shift();

    blog.title = restored.title;
    blog.excerpt = restored.excerpt;
    blog.content = restored.content;
    blog.coverImage = restored.coverImage;
    blog.readTime = calcReadTime(restored.content || '');
    await blog.save();

    res.status(200).json({ success: true, message: 'Revision restored', data: blog });
  } catch (error) { next(error); }
};

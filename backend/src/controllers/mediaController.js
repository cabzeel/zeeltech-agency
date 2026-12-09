const MediaAsset = require('../models/MediaAsset');
const validUrl = (value) => {
  try { const parsed = new URL(value); return ['https:', 'http:'].includes(parsed.protocol); }
  catch { return false; }
};
exports.listMedia = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.kind) filter.kind = req.query.kind;
    if (req.query.search) filter.$text = { $search: String(req.query.search).slice(0, 100) };
    const data = await MediaAsset.find(filter).sort({ createdAt: -1 }).limit(200);
    res.status(200).json({ success: true, count: data.length, data });
  } catch (error) { next(error); }
};
exports.createMedia = async (req, res, next) => {
  try {
    if (!validUrl(req.body.url)) { const e = new Error('Asset URL must be a valid HTTP or HTTPS URL'); e.statusCode = 400; return next(e); }
    const data = await MediaAsset.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, data });
  } catch (error) { next(error); }
};
exports.updateMedia = async (req, res, next) => {
  try {
    if (req.body.url && !validUrl(req.body.url)) { const e = new Error('Asset URL must be a valid HTTP or HTTPS URL'); e.statusCode = 400; return next(e); }
    const data = await MediaAsset.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!data) { const e = new Error('Media asset not found'); e.statusCode = 404; return next(e); }
    res.status(200).json({ success: true, data });
  } catch (error) { next(error); }
};
exports.deleteMedia = async (req, res, next) => {
  try {
    const data = await MediaAsset.findByIdAndDelete(req.params.id);
    if (!data) { const e = new Error('Media asset not found'); e.statusCode = 404; return next(e); }
    res.status(200).json({ success: true, message: 'Media asset deleted' });
  } catch (error) { next(error); }
};

const mongoose = require('mongoose');
const { Schema, model } = mongoose;
const mediaAssetSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  url: { type: String, required: true, trim: true, maxlength: 2048 },
  kind: { type: String, enum: ['image', 'video', 'document'], required: true },
  altText: { type: String, trim: true, maxlength: 300, default: '' },
  caption: { type: String, trim: true, maxlength: 1000, default: '' },
  tags: { type: [String], default: [] },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });
mediaAssetSchema.index({ name: 'text', tags: 'text', altText: 'text' });
module.exports = model('MediaAsset', mediaAssetSchema);

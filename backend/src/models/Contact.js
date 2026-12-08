const mongoose = require('mongoose');
const { Schema, model } = mongoose;

const inquiryNoteSchema = new Schema({
  body: { type: String, required: true, trim: true, maxlength: 4000 },
  author: { type: String, trim: true, maxlength: 120 },
}, { timestamps: true, _id: true });

const contactSchema = new Schema({
  name: { type: String, required: [true, 'name is required'], trim: true, maxlength: 160 },
  email: { type: String, required: [true, 'email is required'], lowercase: true, trim: true, match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,})+$/, 'Please enter a valid email'], maxlength: 254 },
  phone: { type: String, trim: true, maxlength: 60 },
  subject: { type: String, required: true, trim: true, maxlength: 240 },
  message: { type: String, required: [true, 'message is required'], trim: true, minlength: 20, maxlength: 12000 },
  status: { type: String, enum: ['unread', 'read', 'replied', 'archived'], default: 'unread' },
  repliedAt: { type: Date },
  business: { type: String, trim: true, maxlength: 180 },
  service: { type: String, trim: true, maxlength: 180 },
  budget: { type: String, trim: true, maxlength: 100 },
  timeline: { type: String, trim: true, maxlength: 100 },
  website: { type: String, trim: true, maxlength: 500 },
  features: { type: String, trim: true, maxlength: 5000 },
  source: { type: String, trim: true, maxlength: 120, default: 'website' },
  notes: { type: [inquiryNoteSchema], default: [] },
  followUpAt: { type: Date },
}, { timestamps: true });

contactSchema.index({ status: 1, createdAt: -1 });
contactSchema.index({ followUpAt: 1, status: 1 });

const Contact = model('Contact', contactSchema);
module.exports = Contact;

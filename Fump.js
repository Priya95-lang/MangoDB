const mongoose = require('mongoose');

const fumpSchema = new mongoose.Schema({
  title: String,
  description: String,
  createdAt: { type: Date, default: Date.now }
});

mongoose.model('fump', fumpSchema);

const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  Project_ID: { type: Number, unique: true },
  Project_name: { type: String, required: true },
  Project_city: { type: String, required: true },
  Tower_name: { type: String, required: true },
  Unit: { type: String, required: true },
  Customer_city: { type: String, required: true }
});

module.exports = mongoose.model('Project', projectSchema);

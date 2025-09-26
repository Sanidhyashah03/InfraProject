const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  project_ID: { type: Number, unique: true },
  project_name: { type: String, required: true },
  project_city: { type: String, required: true },
  tower: { type: String, required: true },
  unit: { type: String, required: true },
  customer_city: { type: String, required: true }
});

module.exports = mongoose.model('Project', projectSchema);

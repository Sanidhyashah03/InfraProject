const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const Project = require('./models/Project');

const app = express();
app.use(bodyParser.json());

mongoose.connect('mongodb://localhost:27017/InfraProject')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

// Create Project
app.post('/api/projects', async (req, res) => {
  try {
    const lastProject = await Project.findOne().sort({ Project_ID: -1 });
    const nextId = lastProject ? lastProject.Project_ID + 1 : 1;

    const project = new Project({
      Project_ID: nextId,
      ...req.body
    });

    await project.save();
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get All Projects
app.get('/api/projects', async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get Project by ID
app.get('/api/projects/:id', async (req, res) => {
  try {
    const project = await Project.findOne({ Project_ID: req.params.id });
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update Project by ID
app.put('/api/projects/:id', async (req, res) => {
  try {
    const updated = await Project.findOneAndUpdate(
      { Project_ID: req.params.id },
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete Project by ID
app.delete('/api/projects/:id', async (req, res) => {
  try {
    await Project.findOneAndDelete({ Project_ID: req.params.id });
    res.json({ message: 'Project deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

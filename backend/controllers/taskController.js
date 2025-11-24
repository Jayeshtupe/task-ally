const Task = require('../models/task.model')

exports.createTask = async (req, res) => {
  try {
    const { name, project, team, owners, tags, timeToComplete, status } = req.body
    const task = new Task({
      name,
      project,
      team,
      owners,
      tags,
      timeToComplete,
      status
    });
    const saved = await task.save()
    return res.status(201).json(saved)
  } catch (err) {
    return res.status(500).json({ message: err.message })
  }
}

exports.getTask = async (req, res) => {
  try {
    const filters = {};
    if (req.query.status) filters.status = req.query.status
    if (req.query.project) filters.project = req.query.project
    if (req.query.team) filters.team = req.query.team

    const tasks = await Task.find(filters)
      .populate('project')
      .populate('team')
      .populate('owners');
    return res.status(200).json(tasks)
  } catch (err) {
    return res.status(500).json({ message: err.message })
  }
}
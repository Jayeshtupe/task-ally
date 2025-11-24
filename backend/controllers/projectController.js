const Project = require("../models/project.model")

exports.createProject = async(req, res) => {
    try {
        const project = await Project.create(req.body)
        res.status(201).json(project)
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

exports.getProject = async (req, res) => {
    try {
        const project = await Project.find()
        res.json(project)
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}
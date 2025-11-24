const Team = require('../models/team.model')

exports.createTeam = async (req, res) => {
    try {
        const team = await Team.create(req.body)
        res.status(201).json(team)
    } catch(error) {
        res.status(500).json({message: error.message})
    }
}

exports.getTeam = async (req, res) => {
    try {
        const team = await Team.find()
        res.json(team)
    } catch(error) {
        res.status(500).json({message: error.message})
    }
}
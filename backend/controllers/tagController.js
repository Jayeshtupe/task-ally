const Tag = require('../models/tag.model')

exports.createTag = async (req, res) => {
    try {
        const tag = await Tag.create(req.body)
        res.status(201).json(tag)
    } catch(error) {
        res.status(500).json({message: error.message})
    }
}

exports.getTags = async (req, res) => {
    try {
        const tags = await Tag.find()
        res.json(tags)
    } catch(error) {
        res.status(500).json({message: error.message})
    }
}
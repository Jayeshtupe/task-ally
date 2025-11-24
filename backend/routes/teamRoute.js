const express = require('express')
const router = express.Router()
const teamController = require('../controllers/teamController')

router.post('/', teamController.createTeam)
router.get('/', teamController.getTeam)

module.exports = router
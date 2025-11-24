const express = require('express')
const dotenv = require('dotenv')
const cors = require("cors")
const corsOptions = {
    origin: '*',
    Credential: true
}

dotenv.config()

const initializeDatabase = require('./db/db.connect')
const teamRoutes = require('./routes/teamRoute')
const projectRoutes = require('./routes/projectRoutes')
const userRoutes = require('./routes/userRoutes')
const taskRoutes = require('./routes/taskRoutes')
const tagRoutes = require('./routes/tagRoutes')


initializeDatabase()

const app = express()

app.use(express.json())
app.use(cors(corsOptions))

app.use('/teams', teamRoutes)
app.use('/projects', projectRoutes)
app.use('/users', userRoutes)
app.use('/tasks', taskRoutes)
app.use('/tags', tagRoutes)


const PORT = 5000
app.listen(PORT, () => {
    console.log('Server is running on port', PORT)
})
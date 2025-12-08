import { createBrowserRouter } from 'react-router-dom'
import { Children } from 'react'
import Layout from '../components/Layout'
import Dashboard from '../pages/Dashboard'
import AddProjectForm from '../pages/AddProjectForm'
import AddTaskForm from '../pages/AddTaskForm'
import Tasks from '../pages/Projects'

const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout/>,
        children: [
            {
                index: true,
                element: <Dashboard/>
            },
            {
                path: 'add-project',
                element: <AddProjectForm/>

            },
            {

                path: 'add-task',
                element:<AddTaskForm/>
            },
            {
                path: 'tasks',
                element: <Tasks/>
            }
        ]
    }
])

export default router
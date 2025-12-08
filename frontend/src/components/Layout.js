import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'

const Layout = ({children}) => {
    return (
        <div className='d-flex'>
            <Sidebar/>
            <main className='p-4'>
                <Outlet/>
            </main>
        </div>
    )
}

export default Layout
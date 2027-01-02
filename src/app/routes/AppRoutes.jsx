import { BrowserRouter, Routes, Route} from 'react-router-dom'
import AdminRoutes from './AdminRoutes.jsx'
import CustomerRoutes from './CustomerRoutes.jsx'
import PublicRoutes from './PublicRoutes.jsx'
import TechnicianRoutes from './TechnicianRoutes.jsx'


function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/*" element={<PublicRoutes/>} />
                <Route path="/customer/*" element={<CustomerRoutes/>} />
                <Route path="/technician/*" element={<TechnicianRoutes/>} />
                <Route path="/admin/*" element={<AdminRoutes/>} />
            </Routes>
        </BrowserRouter>
    )
}
export default AppRoutes
import AppRoutes from './routes/AppRoutes.jsx'
import AppProvider from './providers/AppProvider.jsx'

function App() {
    return (
        <AppProvider>
            <AppRoutes/>
        </AppProvider>
    )
}
export default App

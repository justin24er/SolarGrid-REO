import { AuthProvider } from './AuthProvider.jsx'
import { ThemeProvider } from './ThemeProvider.jsx'

function AppProvider({children}) {
    return (
        <ThemeProvider>
            <AuthProvider>
                {children}
            </AuthProvider>
        </ThemeProvider>
    )
}
export default AppProvider
import AppRoutes from './routes/AppRoutes';
import AuthProvider from './contexts/AuthContext';

import { BrowserRouter as Router } from 'react-router-dom';

function App() {
    const routerOptions = {
        future: {
            v7_startTransition: true,
            v7_relativeSplatPath: true,
        },
    };

    return (
        <Router {...routerOptions}>
            <AuthProvider>
                <AppRoutes />
            </AuthProvider>
        </Router>
    );
}

export default App;

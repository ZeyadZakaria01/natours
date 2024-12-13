import { Outlet, Navigate, useLocation } from 'react-router-dom';
import useAuthContext from '../hooks/useAuthContext';

const PrivateRoutes = () => {
    const { isAuthenticated } = useAuthContext();
    const location = useLocation();

    return isAuthenticated ? (
        <Outlet />
    ) : (
        <Navigate to="/login" state={{ from: location }} />
    );
};

export default PrivateRoutes;

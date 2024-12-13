import { Outlet, Navigate, useLocation } from 'react-router-dom';
import useAuthContext from '../hooks/useAuthContext';
import Loading from '../components/Loading';

const PrivateRoutes = () => {
    const { authenticating, isAuthenticated } = useAuthContext();
    const location = useLocation();

    return authenticating ? (
        <div className="container px-12 py-24 mx-auto">
            <Loading />
        </div>
    ) : isAuthenticated ? (
        <Outlet />
    ) : (
        <Navigate to="/login" state={{ from: location }} />
    );
};

export default PrivateRoutes;

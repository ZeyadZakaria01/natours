import { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import config from '../config';
import { useNavigate } from 'react-router-dom';

import useAxiosFetch from '../hooks/useAxiosFetch';

const baseUrl = `${config.env.API_BASE_URL}`;
const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [authenticating, setAuthenticating] = useState(true); // To handle re-rendering of the app on page refresh
    const { response, error } = useAxiosFetch('/users/me');
    const navigate = useNavigate();

    useEffect(() => {
        if (response?.data?.doc) {
            setIsAuthenticated(true);
            setUser(response.data.doc);
            setAuthenticating(false);
        }
        if (error) {
            setIsAuthenticated(false);
            setUser(null);
            setAuthenticating(false);
        }
    }, [response, error]);

    // TODO: Handle Token expiration using error from useAxiosFetch

    const login = (user, redirectTo) => {
        setUser(user);
        setIsAuthenticated(true);
        if (redirectTo) {
            navigate(redirectTo, { replace: true });
        } else {
            navigate('/', { replace: true });
        }
    };

    const logout = () => {
        axios.get(`${baseUrl}/users/logout`);
        setUser(null);
        setIsAuthenticated(false);
        navigate('/', { replace: true });
    };

    return (
        <AuthContext.Provider
            value={{ user, isAuthenticated, authenticating, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;

export { AuthContext };

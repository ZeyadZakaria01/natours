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
    const { response } = useAxiosFetch('/users/me');
    const navigate = useNavigate();

    useEffect(() => {
        if (response?.data?.doc) {
            setUser(response.data.doc);
            setIsAuthenticated(true);
        }
    }, [response]);

    // TODO: Handle Token expiration using error from useAxiosFetch

    const login = (user, redirectTo) => {
        setUser(user);
        setIsAuthenticated(true);
        if (redirectTo) {
            console.log('Redirecting to:', redirectTo);
            navigate(redirectTo, { replace: true });
        } else {
            console.log('Redirecting to home');
            navigate('/', { replace: true });
        }
    };

    const logout = () => {
        axios.get(`${baseUrl}/users/logout`);
        setUser(null);
        setIsAuthenticated(false);
        console.log('Redirecting to home');
        navigate('/', { replace: true });
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;

export { AuthContext };

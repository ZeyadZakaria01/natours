import config from '../config';
import axios from 'axios';

const baseUrl = `${config.env.API_BASE_URL}`;

const logout = () => {
    localStorage.clear();
    sessionStorage.clear();
    axios.get(`${baseUrl}/logout`);
};

export default logout;

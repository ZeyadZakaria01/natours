import { useState } from 'react';
import axios from 'axios';
import config from '../config';

const baseUrl = `${config.env.API_BASE_URL}`;
axios.defaults.withCredentials = true;

const useAxiosPost = (url, method = 'post') => {
    const [response, setResponse] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Only allow post, put, and patch methods
    if (!['post', 'put', 'patch'].includes(method)) {
        throw new Error('Invalid method provided');
    }

    const postToServer = async (data) => {
        setLoading(true);
        try {
            const res = await axios({
                method,
                url: `${baseUrl}${url}`,
                data,
                withCredentials: true,
            });
            setResponse(res.data);
        } catch (err) {
            setError(err.response?.data?.message || err.message);
        } finally {
            setLoading(false);
        }
    };

    return { response, loading, error, postToServer };
};

export default useAxiosPost;

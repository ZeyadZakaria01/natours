import { useState, useEffect } from 'react';
import axios from 'axios';
import config from '../config';

const baseUrl = `${config.env.API_BASE_URL}`;
axios.defaults.withCredentials = true;

const useAxiosFetch = (url) => {
    const [response, setResponse] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;

        const retrieveData = async () => {
            try {
                const response = await axios.get(`${baseUrl}${url}`);
                setResponse(response.data);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        };
        retrieveData(() => {
            return { isMounted };
        });
    }, [url]);

    return { response, loading, error };
};

export default useAxiosFetch;

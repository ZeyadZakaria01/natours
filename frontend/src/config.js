export default {
    env: {
        API_BASE_URL: import.meta.env.VITE_API_BASE_URL,
        API_UPLOAD_ENDPOINT: import.meta.env.VITE_API_UPLOAD_ENDPOINT,
    },
    maptiler: {
        apiKey: import.meta.env.VITE_MAPTILER_API_KEY,
    },
};

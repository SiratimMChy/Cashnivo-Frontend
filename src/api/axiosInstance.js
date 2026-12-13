import axios from 'axios';
import auth from '../firebase/firebase.config';

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'https://cashnivo.vercel.app',
});

axiosInstance.interceptors.request.use(
    async (config) => {
        const currentUser = auth.currentUser;
        if (currentUser) {
            try {
                const token = await currentUser.getIdToken();
                config.headers.Authorization = `Bearer ${token}`;
            } catch {
                // Proceed without auth header if token retrieval fails
            }
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default axiosInstance;

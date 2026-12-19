import axios from 'axios';
import Cookies from 'js-cookie';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api'; // Ensure this matches your backend URL

const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true, // This is crucial for sending and receiving HTTP-only cookies
    headers: {
        'Content-Type': 'application/json',
    },
});

// Optional: Interceptor to attach token from local storage if available (useful for non-cookie auth)
// Not strictly needed if you rely solely on HttpOnly cookies as per your backend
api.interceptors.request.use(
    config => {
        const token = Cookies.get('token'); // Or localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    error => {
        return Promise.reject(error);
    }
);

api.interceptors.response.use(
    response => response,
    error => {
        // Handle specific error codes globally, e.g., redirect to login on 401
        if (error.response && error.response.status === 401) {
            console.log("Unauthorized request, possibly token expired or invalid.");
            // Optionally, clear local storage/cookies and redirect to login
            Cookies.remove('token');
            // window.location.href = '/login'; // Or use react-router-dom's history
        }
        return Promise.reject(error);
    }
);

export default api;
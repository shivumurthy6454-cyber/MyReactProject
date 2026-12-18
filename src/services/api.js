import axios from "axios";

const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com",
    headers: {
        "Content-Type": "application/json"
    }
});

// Request Interceptor
api.interceptors.request.use(
    (config) => {
        console.log("Request Sent:", config.url);

        // Add authorization token if available
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);
// Response Interceptor
api.interceptors.response.use(
    (response) => {
        console.log("Response Received:", response.status);

        return response;
    },
    (error) => {
        if (error.response) {
            if (error.response.status === 401) {
                console.log("Unauthorized! Please login.");
            }

            if (error.response.status === 404) {
                console.log("Resource not found!");
            }

            if (error.response.status >= 500) {
                console.log("Server error!");
            }
        } else {
            console.log("Network error!");
        }

        return Promise.reject(error);
    }
);
export default api;
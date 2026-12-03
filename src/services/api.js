import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "https://chhaya-backend-cyxy.onrender.com/api",
    headers: {
        "Content-Type": "application/json"
    }
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});1

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;
        const requestUrl = error.config?.url || "";
        const isAuthAttempt = requestUrl.includes("/auth/login") || requestUrl.includes("/auth/register");

        if (status === 401 && !isAuthAttempt) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            if (["/admin", "/user", "/profile"].some((path) => window.location.pathname.startsWith(path))) {
                window.location.replace("/login");
            }
        }

        return Promise.reject(error);
    }
);

export default api;
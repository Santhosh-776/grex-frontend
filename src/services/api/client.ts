import axios from "axios";

// Environment variable or default local URL
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Crucial for sending/receiving httpOnly cookies (auth-token)
  headers: {
    "Content-Type": "application/json",
  },
});

// Response interceptor to handle global errors like 401 Unauthorized
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // If we receive a 401, the user is not authenticated or the token expired
    if (error.response?.status === 401) {
      // We could trigger a global store action here to clear user state,
      // or redirect to login. For now, we just pass the error down.
      // E.g., window.location.href = "/login" if not already there.
    }
    return Promise.reject(error);
  }
);

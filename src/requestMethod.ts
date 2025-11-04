import axios from "axios";
import { getSession } from "next-auth/react";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api/";

export const makeRequest = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // Important: This sends cookies automatically
});

// Add request interceptor to include NextAuth session data
makeRequest.interceptors.request.use(
  async (config) => {
    try {
      // Get the NextAuth session (which contains JWT data)
      const session = await getSession();

      if (session?.user) {
        // Add user info to headers for backend verification
        config.headers["X-User-Id"] = session.user.id;
        config.headers["X-User-Email"] = session.user.email;

        // If user is admin, include that info
        if (session.user.isAdmin) {
          config.headers["X-User-Role"] = "admin";
        }

        // The actual JWT token is automatically sent via cookies
        // because of withCredentials: true
        // The cookie name is: next-auth.session-token (development)
        // or __Secure-next-auth.session-token (production with HTTPS)
      }

      return config;
    } catch (error) {
      console.error("Error getting session:", error);
      return config;
    }
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
makeRequest.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error.response?.status;

    if (status === 401) {
      // Unauthorized - session expired or invalid
      console.error("Unauthorized request - session may have expired");

      // Optional: Clear any client-side state
      // localStorage.clear();

      // Redirect to login with callback URL
      const currentPath = window.location.pathname;
      window.location.href = `/login?callbackUrl=${encodeURIComponent(
        currentPath
      )}`;
    }

    if (status === 403) {
      // Forbidden - user doesn't have permission
      console.error("Forbidden - insufficient permissions");
      // Optionally redirect to home or show error
    }

    return Promise.reject(error);
  }
);

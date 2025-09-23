import axios from "axios";

// Prefer Next.js rewrite (see next.config.js) by default: '/api/v1'
// If NEXT_PUBLIC_API_URL is provided, normalize it to include '/api/v1' if missing.
function resolveBaseUrl() {
  const raw = process.env.NEXT_PUBLIC_API_URL;
  if (!raw) return "/api/v1";
  const trimmed = raw.replace(/\/$/, "");
  if (trimmed.endsWith("/api/v1")) return trimmed;
  return `${trimmed}/api/v1`;
}

export const api = axios.create({
  baseURL: resolveBaseUrl(),
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/auth/login";
      }
    }
    return Promise.reject(error);
  }
);

// Auth API functions
export const authApi = {
  login: (credentials: {
    email: string;
    password: string;
    rememberMe?: boolean;
  }) => api.post("/auth/login", credentials),

  register: (userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone: string;
    role: "parent" | "tutor";
  }) => api.post("/auth/register", userData),

  logout: () => api.post("/auth/logout"),
};

// Requirements API functions
export const requirementsApi = {
  getAll: () => api.get("/requirements"),
  create: (requirement: any) => api.post("/requirements", requirement),
  update: (id: string, requirement: any) =>
    api.put(`/requirements/${id}`, requirement),
  delete: (id: string) => api.delete(`/requirements/${id}`),
};

// Subjects API functions
export const subjectsApi = {
  getAll: () => api.get("/subjects"),
};

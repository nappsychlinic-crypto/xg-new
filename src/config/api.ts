import axios from 'axios';

/**
 * API configuration based on environment
 */

const getApiBaseUrl = (): string => {
    // Check if we're in production environment
    if (process.env.NODE_ENV === 'production') {
        return 'https://xaregrowth.com';
    }

    // Default to localhost for development
    return 'http://localhost:5490';
};

export const API_BASE_URL = getApiBaseUrl();

export const API_ENDPOINTS = {
    CONTENT: '/api/content/',
    CONTACT: '/api/public/contactUs',
    SUBSCRIBE: '/api/public/subscribePlan',
    AUTH: {
        LOGIN: '/api/auth/login',
        FORGOT_PASSWORD: '/api/auth/forgot-password',
        RESET_PASSWORD: '/api/auth/reset-password',
    },
    AUDIT: {
        QUESTIONS: '/api/auditQuestion/tenant',
        SUBMIT: '/api/auditQuestion/',
        GET_ANSWER: '/api/auditQuestion/'
    }
} as const;

// Central Axios Instance
export const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request Interceptor: Inject Token and Tenant (skip for public content)
apiClient.interceptors.request.use((config) => {
    // Check if the request is for public content service
    const isPublicContent = config.url?.startsWith(API_ENDPOINTS.CONTENT);

    if (typeof window !== 'undefined' && !isPublicContent) {
        const token = localStorage.getItem('CLASHMATE_ACCESS_TOKEN');
        const tenant = localStorage.getItem('tenant');
        
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        
        // Always send x-tenant for other endpoints, matching legacy behavior
        config.headers['x-tenant'] = tenant || "";
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

// Response Interceptor: Handle 401 & 403 (but skip for login)
apiClient.interceptors.response.use((response) => {
    return response;
}, (error) => {
    const isLoginRequest = error.config?.url?.includes(API_ENDPOINTS.AUTH.LOGIN);
    
    // Clear session on Unauthorized (401) or Forbidden (403)
    if ((error.response?.status === 401 || error.response?.status === 403) && !isLoginRequest) {
        if (typeof window !== 'undefined') {
            console.warn(`Auth error ${error.response?.status}: Clearing session and redirecting.`);
            localStorage.clear();
            sessionStorage.clear();
            window.location.href = '/';
        }
    }
    return Promise.reject(error);
});

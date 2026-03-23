import { apiClient, API_ENDPOINTS } from '@/config/api';

export interface LoginResponse {
    accessToken: string;
    userId: string;
    tenant: string;
    roleList: string[];
    permissionList: string[];
    fullName: string;
}

export interface ForgotPasswordPayload {
    email: string;
}

export interface ResetPasswordPayload {
    token: string;
    password: string;
    confirmPassword: string;
}

const authService = {
    async login(username: string, password: string): Promise<LoginResponse> {
        const response = await apiClient.post(API_ENDPOINTS.AUTH.LOGIN, {
            username,
            password,
        });
        return response.data;
    },

    async forgotPassword(data: ForgotPasswordPayload): Promise<void> {
        await apiClient.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, data);
    },

    async resetPassword(data: ResetPasswordPayload): Promise<{ responseStatus: string; message?: string }> {
        const response = await apiClient.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, data);
        return response.data;
    },
};

export default authService;

import { apiClient, API_ENDPOINTS } from '@/config/api';

export interface AuditQuestion {
    uniqueId: string;
    question: string;
    category: string;
    description?: string;
}

export interface AuditAnswer {
    questionId: string;
    score: number;
}

export interface AuditSubmission {
    email: string;
    title: string;
    lastName: string;
    firstName: string;
    country: string;
    contactNumber: string;
    answers: AuditAnswer[];
}

const auditService = {
    async listQuestions(): Promise<AuditQuestion[]> {
        try {
            const response = await apiClient.get(API_ENDPOINTS.AUDIT.QUESTIONS);
            return response.data;
        } catch (error) {
            console.error('Error fetching audit questions:', error);
            throw error;
        }
    },

    async submitQuestionnaire(data: AuditSubmission): Promise<any> {
        try {
            const response = await apiClient.post(API_ENDPOINTS.AUDIT.SUBMIT, data);
            return response.data;
        } catch (error) {
            console.error('Error submitting audit questionnaire:', error);
            throw error;
        }
    },

    async getAnswer(uniqueId: string): Promise<any> {
        try {
            const response = await apiClient.get(`${API_ENDPOINTS.AUDIT.GET_ANSWER}${uniqueId}`);
            return response.data;
        } catch (error) {
            console.error(`Error fetching audit answer ${uniqueId}:`, error);
            throw error;
        }
    }
};

export default auditService;

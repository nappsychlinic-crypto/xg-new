import { apiClient, API_ENDPOINTS } from '@/config/api';

export interface ContactUsPayload {
    services: string[];
    country: string;
    deliveryPeriod: string;
    name: string;
    email: string;
    contactNumber: string;
    currentCountry: string;
}

const contactService = {
    async contactUs(data: ContactUsPayload): Promise<void> {
        await apiClient.post(API_ENDPOINTS.CONTACT, data);
    },
};

export default contactService;

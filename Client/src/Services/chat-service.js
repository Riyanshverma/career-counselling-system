import axios from "axios";

class ChatService {
    constructor() {
        this.apiClient = axios.create({
            baseURL: import.meta.env.VITE_CHAT_URL,
            withCredentials: true,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    async sendChatQuery(query) {
        try {
            const response = await this.apiClient.post('/query', { query });
            return {
                success: true,
                data: response?.data,
                message: "Road map found successfully",
            };
        } catch (error) {
            return {
                success: false,
                message: "Chat service error",
            };
        }
    }
}

const chatService = new ChatService();

export default chatService;
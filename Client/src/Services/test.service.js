import axios from "axios";

class TestService {
    constructor() {
        this.apiClient = axios.create({
            baseURL: import.meta.env.VITE_BASE_URL,
            withCredentials: true,
        });
    }

    async submitTestResponse(data) {
        try {
            const response = await this.apiClient.post(
                '/user/evaluate-test',
                data,
                { headers: { 'Content-Type': 'application/json' } }
            )

            return {
                success: response?.data?.success,
                message: response?.data?.message,
                data: response?.data?.data
            }
        } catch (error) {
            return {
                success: error?.response?.data?.success,
                message: error?.response?.data?.message
            }
        }
    }
}

const testService = new TestService()

export default testService
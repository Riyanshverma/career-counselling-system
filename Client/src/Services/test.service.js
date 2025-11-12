import axios from "axios";

class TestService {
    constructor() {
        this.apiClient = axios.create({
            baseURL: import.meta.env.VITE_BASE_URL,
            withCredentials: true,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    async submitTestResponse(data) {
        try {
            const response = await this.apiClient.post(
                '/user/evaluate-test',
                data,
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

    async jobInterests(riasec, bigfive) {
        try {
            const response = await this.apiClient.get(
                '/user/job-interests',
                { params: { riasec: JSON.stringify(riasec), bigfive: JSON.stringify(bigfive) } }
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
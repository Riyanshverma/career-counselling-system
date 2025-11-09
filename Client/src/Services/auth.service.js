import axios from "axios";

class AuthService {
    constructor() {
        this.apiClient = axios.create({
            baseURL: import.meta.env.VITE_BASE_URL,
            withCredentials: true,
        });
    }

    async signUp({ email, password, first_name, last_name }) {
        try {
            const response = await this.apiClient.post(
                '/user/auth/signup',
                { email, password, first_name, last_name },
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

    async logIn({ email, password }) {
        try {
            const response = await this.apiClient.post(
                '/user/auth/login',
                { email, password },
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

    async logOut() {
        try {
            const response = await this.apiClient.post('/user/auth/logout')
            return {
                success: response?.data?.success,
                message: response?.data?.message
            }
        } catch (error) {
            return {
                success: error?.response?.data?.success,
                message: error?.response?.data?.message
            }
        }
    }
}

const authService = new AuthService()

export default authService
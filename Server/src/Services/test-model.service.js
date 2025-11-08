import axios from 'axios'

class ModelService {
    constructor() {
        this.apiClient = axios.create({
            baseURL: process.env.MODEL_URL,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    async predict(type, inputs) {
        try {
            const response = await this.apiClient.post(
                `/predict/${type}`,
                { inputs }
            );

            if (!response) {
                throw new Error(`No response for ${type} prediction.`);
            }
            return response?.data?.predictions
        } catch (error) {
            console.error(`Error predicting ${type} test: ${error}`)
            throw error
        }
    }
}

const modelService = new ModelService();

export { modelService };
import { riasec_codes, bigfive_codes } from "../Data/index.js";
import { modelService, supabaseService } from "../Services/index.js";

const evaluateTest = async (req, res) => {
    try {
        const { responses } = req.body
        if (Object.values(responses).some((val) => val === null)) {
            return res.status(400).json({
                success: false,
                message: `Missing fields required.`
            })
        }

        const riasec_values = riasec_codes.map(code => Number(responses[code]));
        const riasec_prediction = await modelService.predict('riasec', riasec_values)
        
        const bigfive_values = bigfive_codes.map(code => Number(responses[code]));
        const bigfive_prediction = await modelService.predict('bigfive', bigfive_values)

        return res.status(200).json({
            success: true,
            message: "Test evaluated successfully.",
            data: {
                riasec: riasec_prediction,
                bigfive: bigfive_prediction
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `An error occurred while evaluating test.`,
            error: error.message
        })
    }
}

const jobInterests = async (req, res) => {
    try {
        const { riasec, bigfive } = req.body
        if(!riasec || !bigfive) {
            return res.status(400).json({
                success: false,
                message: `Missing fields required.`
            })
        }

        const riasec_max = Object.entries(riasec).reduce((max, [key, value]) => value > max.value ? { key, value} : max, { key: null, value: 0})
        const result = await supabaseService.jobInterests(`${riasec_max.key.toLowerCase()}_jobs`)

        const best_interests = result.map((interest) => {
            
        })
        return res.status(200).json({
            success: true,
            message: "Job interests found successfully.",
            data: result
        })
        
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `An error occurred while finding job interests.`,
            error: error.message
        })
    }
}

export { evaluateTest, jobInterests }
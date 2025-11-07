import { riasec_codes, bigFive_codes } from "../Data/index.js";

const evaluateTest = async (req, res) => {
    try {
        const { responses } = req.body
        if(!responses) {
            return res.status(400).json({
                success: false,
                message: `Missing fields required.`
            })
        }

        const riasec_values = riasec_codes.map(code => responses[code]);
        // const riasec_scores = await 





        
        const bigFive_values = bigFive_codes.map(code => responses[code]);

    } catch (error) {
        // handle error
    }
}

export { evaluateTest }
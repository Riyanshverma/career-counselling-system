import { riasec_codes, bigfive_codes } from "../Data/index.js";
import { modelService, supabaseService } from "../Services/index.js";
import { bestInterests, interestCategory } from "../Utils/index.js";

const evaluateTest = async (req, res) => {
    try {
        const { id, data: { responses } } = req.body
        if (Object.values(responses).some((val) => val === null) || !id) {
            return res.status(400).json({
                success: false,
                message: `Missing fields required.`
            })
        }

        const riasec_values = riasec_codes.map(code => Number(responses[code]));
        const riasec_prediction = await modelService.predict('riasec', riasec_values)
        const bigfive_values = bigfive_codes.map(code => Number(responses[code]));
        const bigfive_prediction = await modelService.predict('bigfive', bigfive_values)

        await supabaseService.testResult(id, { riasec: riasec_prediction, bigfive: bigfive_prediction })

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

const jobInterest = async (req, res) => {
    try {
        let { riasec, bigfive } = req.query
        if (!riasec || !bigfive) {
            return res.status(400).json({
                success: false,
                message: `Missing fields required.`
            })
        }
        [riasec, bigfive] = [JSON.parse(riasec), JSON.parse(bigfive)]
        const { key: riasec_max } = Object.entries(riasec).reduce((max, [key, value]) => value > max.value ? { key, value } : max, { key: null, value: 0 })
        console.log(riasec_max);
        
        bigfive = Object.fromEntries(Object.entries(bigfive).map(([key, value]) => [key, (value - 1) / 4]));

        const result = await supabaseService.jobInterests(`${riasec_max.toLowerCase()}_interest`)

        const best_interests = await bestInterests(result, bigfive)

        return res.status(200).json({
            success: true,
            message: "Job interests found successfully.",
            data: best_interests
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `An error occurred while finding job interests.`,
            error: error.message
        })
    }
}

const interestRoadMap = async (req, res) => {
    try {
        const { interest } = req.query
        if (!interest) {
            return res.status(400).json({
                success: false,
                message: `Missing fields required.`
            })
        }

        const interest_category_roadmap = await interestCategory(interest)
        if (!interest_category_roadmap) {
            return res.status(404).json({
                success: false,
                message: `No roadmap found for this interest.`
            })
        }

        return res.status(200).json({
            success: true,
            message: "Interest roadmap found successfully.",
            data: interest_category_roadmap
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `An error occurred while finding interest roadmap.`,
            error: error.message
        })
    }
}

export { evaluateTest, jobInterest, interestRoadMap }

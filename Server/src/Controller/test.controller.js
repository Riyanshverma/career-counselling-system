import { riasec_codes, bigfive_codes, bigfive_traits, interests_roadmap } from "../Data/index.js";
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

        // TODO: Save the data in the database...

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

        const result = await supabaseService.jobInterests(`${riasec_max.toLowerCase()}_jobs`)

        let best_interests = result.map((interest) => {
            const weights = { 'E': 1, 'ES': 1, 'A': 1, 'C': 1, 'O': 1 }
            interest['Critical_Traits'].forEach((trait) => {
                weights[trait] *= 2
            })
            const total_weight = Object.values(weights).reduce((sum, weight) => sum + weight, 0)
            let fit_score = 0
            Object.keys(weights).forEach((trait) => fit_score += (1 - Math.abs(bigfive[bigfive_traits[trait]] - interest[`${trait}_ideal`])) * weights[trait]);

            return { Occupation: interest.Occupation, fit_percentage: (fit_score / total_weight) * 100 }
        })
        best_interests = best_interests.sort((a, b) => b.fit_percentage - a.fit_percentage);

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

        let found_category = null;
        for (const categories of Object.values(interests_roadmap)) {
            const category = categories.find((cat) => cat.job_interests.includes(interest));
            if (category) {
                found_category = category;
                break;
            }
        }
        if (!found_category) {
            return res.status(404).json({
                success: false,
                message: `No roadmap found for this interest.`
            })
        }

        return res.status(200).json({
            success: true,
            message: "Interest roadmap found successfully.",
            data: found_category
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

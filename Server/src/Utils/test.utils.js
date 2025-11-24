import { bigfive_traits, interests_roadmap } from "../Data/index.js"

const bestInterests = (job_interests, bigfive) => {
    try {
        const best_interests = job_interests.map((interest) => {
            const weights = { 'E': 1, 'ES': 1, 'A': 1, 'C': 1, 'O': 1 }
            interest['Critical_Traits'].forEach((trait) => {
                weights[trait] *= 2
            })
            const total_weight = Object.values(weights).reduce((sum, weight) => sum + weight, 0)
            let fit_score = 0
            Object.keys(weights).forEach((trait) => fit_score += (1 - Math.abs(bigfive[bigfive_traits[trait]] - interest[`${trait}_ideal`])) * weights[trait]);

            return { Occupation: interest.Occupation, fit_percentage: (fit_score / total_weight) * 100 }
        })
        return best_interests.sort((a, b) => b.fit_percentage - a.fit_percentage);
    } catch (error) {
        console.error(`Error finding best interests: ${error}`)
        throw error
    }
}

const interestCategory = (interest) => {
    try {
        for (const categories of Object.values(interests_roadmap)) {
            const category = categories.find((cat) => cat.job_interests.includes(interest));
            if(category) {
                return category
            }
        }
        return null
    } catch (error) {
        console.error(`Error finding interest category: ${error}`)
        throw error
    }
}

export { bestInterests, interestCategory }
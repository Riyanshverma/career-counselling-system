import { verifyToken } from "../Utils/index.js";

const authenticateToken = (req, res, next) => {
    try {
        const token = req.cookies.token
        if (!token) {
            return res.status(401).json({
                success: false,
                message: `Authentication required, please log in.`
            })
        }

        const decoded = verifyToken(token)
        if(!decoded || !decoded.user_id || !decoded.email) {
            throw new Error(`Token is invalid or missing user information.`)
        }
        next()
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: `Invalid or expired token`,
            error: error.message
        })
    }
}

export { authenticateToken }
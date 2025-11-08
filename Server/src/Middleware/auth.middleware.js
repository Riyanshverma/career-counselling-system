import jwt from 'jsonwebtoken';
import { body } from 'express-validator';

export const validateSignUp = [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 6 }),
    body('firstName').notEmpty(),
    body('lastName').notEmpty()
]

export const validateSignIn = [
    body('email').isEmail().normalizeEmail(),
    body('password').notEmpty()
]

export const verifyToken = (req, res, next) => {
    try {
        const token = req.cookies.token || req.headers.authorization?.split(' ')[1]
        if (!token) {
            return res.status(401).json({ error: 'Access denied' })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded
        next()
    } catch (error) {
        res.status(401).json({ error: 'Invalid token' })
    }
}

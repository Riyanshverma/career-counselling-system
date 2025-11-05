import { AuthService } from '../Services/supabase.service.js'
import { validationResult } from 'express-validator'

export class AuthController {
    static async signUp(req, res) {
        try {
            const errors = validationResult(req)
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() })
            }

            const { email, password, firstName, lastName } = req.body

            if (!email || !password || !firstName || !lastName) {
                return res.status(400).json({
                    error: 'Missing required fields'
                })
            }

            const result = await AuthService.signUp({
                email,
                password,
                firstName,
                lastName
            })

            res.cookie('token', result.token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                maxAge: 24 * 60 * 60 * 1000
            })

            return res.status(201).json({
                message: 'User created successfully',
                data: result
            })
        } catch (error) {
            return res.status(400).json({ error: error.message })
        }
    }
}
import { supabaseService } from '../Services/index.js'
import { generateToken } from '../Utils/index.js'

const signUp = async (req, res) => {
    try {
        const { email, password, first_name, last_name } = req.body
        if(!email || !password || !first_name || !last_name) {
            return res.status(400).json({
                success: false,
                message: `Missing fields required.`
            })
        }

        const identity_response = await supabaseService.checkIdentity(email)
        if (identity_response) {
            return res.status(409).json({
                success: false,
                message: `User already exists.`
            })
        }

        const response = await supabaseService.signUp(email, password, first_name, last_name)

        const payload = {
            user_id: response.user.id,
            email: response.user.email
        }
        const token = generateToken(payload)
        res.cookie('token', token, {
            httpOnly: true,
            secure: true,
            sameSite: 'strict',
            maxAge: 60 * 60 * 1000
        })

        return res.status(201).json({
            success: true,
            message: `User created successfully`,
            data: response
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `An error occurred while signing up.`,
            error: error.message
        })
    }
}

const logIn = async (req, res) => {
    try {
        const { email, password } = req.body
        if(!email || !password) {
            return res.status(400).json({
                success: false,
                message: `Missing fields required.`
            })
        }
        
        const response = await supabaseService.checkIdentity(email)
        if(!response) {
            return res.status(404).json({
                success: false,
                message: `User does not exist.`
            })
        }

        await supabaseService.logIn(email, password)

        const payload = {
            user_id: response.id,
            email: response.email
        }
        const token = generateToken(payload)
        res.cookie('token', token, {
            httpOnly: true,
            secure: true,
            sameSite: 'strict',
            maxAge: 60 * 60 * 1000
        })

        return res.status(200).json({
            success: true,
            message: `User logged in successfully.`,
            data: response
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `An error occurred while logging in.`,
            error: error.message
        })
    }
}

const logOut = async (req, res) => {
    try {
        await supabaseService.logOut()

        res.clearCookie('token', {
            httpOnly: true,
            secure: true,
            sameSite: 'strict'
        })

        return res.status(200).json({
            success: true,
            message: `Logged out successfully.`
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `An error occurred while logging out.`,
            error: error.message
        })
    }
}

export { signUp, logIn, logOut }
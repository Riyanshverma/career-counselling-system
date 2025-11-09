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

const signIn = async (req,res) => {
  try {
    const {email, password} = req.body
    if(!email || !password){
      return res.status(400).json({
        sucess: false,
        message: "Email and Password are required"
      })
    }
    const response = await supabaseService.signIn(email,password)
    const payload = {user_id: response.user.id, email: response.user.email}
    const token = generateToken(payload)

    res.cookie('token', token, {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
      maxAge: 60*60*1000
    })
    return res.status(200).json({
      success: true,
      message: 'Sign in Successful',
      data: response
    })
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Authentication Failed',
      error: error.message
    })
  }
}

export { signUp, signIn }
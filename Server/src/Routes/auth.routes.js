import { Router } from 'express'
import { AuthController } from '../Controller/auth.controller.js'
import { validateSignUp, validateSignIn, verifyToken } from '../Middleware/auth.middleware.js'

const router = Router()

router.post('/signup', validateSignUp, AuthController.signUp)
router.post('/signin', validateSignIn, AuthController.signIn)

export default router
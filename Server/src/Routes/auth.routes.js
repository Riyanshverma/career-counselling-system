import { Router } from 'express'
import { AuthController } from '../Controller/auth.controller.js'
import { validateSignUp, validateSignIn } from '../Middleware/auth.middleware.js'

const router = Router()

router.post('/signup', validateSignUp, (req, res) => AuthController.signUp(req, res))
router.post('/signIn', validateSignIn, (req, res) => AuthController.signIn(req, res))
export default router
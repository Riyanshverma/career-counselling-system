import { Router } from 'express'
import { signUp, logIn, logOut } from '../Controller/index.js'
import { authenticateToken } from '../Middleware/index.js'

const router = Router()

router.post('/auth/signup', signUp)
router.post('/auth/login', logIn)
router.post('/auth/logout', authenticateToken, logOut)

export default router
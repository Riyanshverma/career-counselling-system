import { Router } from 'express'
import { signUp, signIn } from '../Controller/index.js'

const router = Router()

router.post('/auth/signup', signUp)
router.post('/auth/signin', signIn)

export default router
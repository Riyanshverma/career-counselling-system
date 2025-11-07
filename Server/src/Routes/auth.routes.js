import { Router } from 'express'
import { userSignUp } from '../Controller/index.js'

const router = Router()

router.post('/auth/signup', userSignUp)


export default router
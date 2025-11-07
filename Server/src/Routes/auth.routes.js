import { Router } from 'express'
import { signUp } from '../Controller/index.js'

const router = Router()

router.post('/auth/signup', signUp)


export default router
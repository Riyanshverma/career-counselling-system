import { Router } from "express";
import { evaluateTest, jobInterest } from "../Controller/index.js";
import { authenticateToken } from "../Middleware/index.js";

const router = Router()

router.post('/evaluate-test', authenticateToken, evaluateTest)
router.get('/job-interest', authenticateToken, jobInterest)

export default router
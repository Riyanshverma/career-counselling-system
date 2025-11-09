import { Router } from "express";
import { evaluateTest, jobInterests } from "../Controller/index.js";
import { authenticateToken } from "../Middleware/index.js";

const router = Router()

router.post('/evaluate-test', authenticateToken, evaluateTest)
router.get('/job-interests', authenticateToken, jobInterests)

export default router
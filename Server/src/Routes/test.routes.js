import { Router } from "express";
import { evaluateTest } from "../Controller/index.js";
import { authenticateToken } from "../Middleware/index.js";

const router = Router()

router.post('/evaluate-test', authenticateToken, evaluateTest)

export default router
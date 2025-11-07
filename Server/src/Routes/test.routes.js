import { Router } from "express";
import { evaluateTest } from "../Controller/index.js";

const router = Router()

router.post('/evaluate-test', evaluateTest)

export default router
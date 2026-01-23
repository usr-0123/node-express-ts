import { Router } from "express";
import { checkHealth } from "./health.controller";

/**
 * @openapi
 * /health:
 *   get:
 *     summary: Check API health
 *     tags:
 *       - Health
 *     responses:
 *       200:
 *         description: API is healthy
 */
const router = Router();

router.get("/", checkHealth);

export default router;
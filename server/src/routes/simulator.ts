import { Router } from 'express';
import { runSimulation, getHistory, runSimulationSchema } from '../controllers/simulatorController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.use(authenticate);

router.post('/run', validate(runSimulationSchema), asyncHandler(runSimulation));
router.get('/history/:userId', asyncHandler(getHistory));

export default router;

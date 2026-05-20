import { Router } from 'express';
import { getUserAnalytics, recalculateAnalytics } from '../controllers/analyticsController';
import { authenticate } from '../middleware/auth';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.use(authenticate);

router.get('/user/:userId', asyncHandler(getUserAnalytics));
router.post('/recalculate', asyncHandler(recalculateAnalytics));

export default router;

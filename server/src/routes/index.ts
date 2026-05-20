import { Router } from 'express';
import authRoutes from './auth';
import attendanceRoutes from './attendance';
import analyticsRoutes from './analytics';
import simulatorRoutes from './simulator';
import subjectRoutes from './subjects';

const router = Router();

router.use('/auth', authRoutes);
router.use('/attendance', attendanceRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/simulator', simulatorRoutes);
router.use('/subjects', subjectRoutes);

export default router;

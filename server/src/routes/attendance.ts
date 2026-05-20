import { Router } from 'express';
import {
  getUserAttendance,
  createAttendance,
  updateAttendance,
  deleteAttendance,
  createAttendanceSchema,
  updateAttendanceSchema,
} from '../controllers/attendanceController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.use(authenticate);

router.get('/user/:userId', asyncHandler(getUserAttendance));
router.post('/', validate(createAttendanceSchema), asyncHandler(createAttendance));
router.put('/:id', validate(updateAttendanceSchema), asyncHandler(updateAttendance));
router.delete('/:id', asyncHandler(deleteAttendance));

export default router;

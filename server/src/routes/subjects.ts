import { Router } from 'express';
import { createSubject, getUserSubjects, deleteSubject, createSubjectSchema } from '../controllers/subjectController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.use(authenticate);

router.get('/user/:userId', asyncHandler(getUserSubjects));
router.post('/', validate(createSubjectSchema), asyncHandler(createSubject));
router.delete('/:id', asyncHandler(deleteSubject));

export default router;

import { Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../utils/prisma';
import { AppError, NotFoundError } from '../utils/errors';

export const createSubjectSchema = z.object({
  subjectName: z.string().min(2).max(200),
  subjectCode: z.string().min(1).max(20),
  semester: z.number().int().min(1).max(8),
  department: z.string().max(100).optional(),
});

export async function createSubject(req: Request, res: Response): Promise<void> {
  const userId = req.user!.userId;
  const { subjectName, subjectCode, semester, department } = req.body;

  const existing = await prisma.subject.findUnique({
    where: { subjectCode },
  });
  if (existing) {
    throw new AppError('Subject code already exists', 409);
  }

  const subject = await prisma.subject.create({
    data: {
      subjectName,
      subjectCode,
      semester,
      department: department || null,
      userId,
    },
  });

  res.status(201).json({ status: 'success', data: { subject } });
}

export async function getUserSubjects(req: Request, res: Response): Promise<void> {
  const userId = parseInt(String(req.params.userId), 10);

  const subjects = await prisma.subject.findMany({
    where: { userId },
    include: {
      _count: { select: { attendance: true } },
    },
    orderBy: { subjectName: 'asc' },
  });

  res.json({ status: 'success', data: { subjects } });
}

export async function deleteSubject(req: Request, res: Response): Promise<void> {
  const userId = req.user!.userId;
  const subjectId = parseInt(String(req.params.id), 10);

  const subject = await prisma.subject.findFirst({
    where: { id: subjectId, userId },
  });
  if (!subject) {
    throw new NotFoundError('Subject');
  }

  await prisma.subject.delete({ where: { id: subjectId } });

  res.json({ status: 'success', data: null });
}

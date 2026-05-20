import { Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../utils/prisma';
import { AttendanceStatus } from '@prisma/client';
import { NotFoundError } from '../utils/errors';

export const createAttendanceSchema = z.object({
  subjectId: z.number().int(),
  attendedClasses: z.number().int().min(0),
  totalClasses: z.number().int().min(1),
  safeLeaves: z.number().int().min(0).optional(),
});

export const updateAttendanceSchema = z.object({
  attendedClasses: z.number().int().min(0).optional(),
  totalClasses: z.number().int().min(1).optional(),
  safeLeaves: z.number().int().min(0).optional(),
});

function calculateStatus(percentage: number): AttendanceStatus {
  if (percentage >= 75) return 'safe';
  if (percentage >= 65) return 'warning';
  return 'danger';
}

export async function getUserAttendance(req: Request, res: Response): Promise<void> {
  const userId = parseInt(String(req.params.userId), 10);

  const records = await prisma.attendance.findMany({
    where: { userId },
    include: {
      subject: {
        select: { id: true, subjectName: true, subjectCode: true },
      },
    },
    orderBy: { updatedAt: 'desc' },
  });

  res.json({ status: 'success', data: { attendance: records } });
}

export async function createAttendance(req: Request, res: Response): Promise<void> {
  const userId = req.user!.userId;
  const { subjectId, attendedClasses, totalClasses, safeLeaves } = req.body;

  const subject = await prisma.subject.findFirst({
    where: { id: subjectId, userId },
  });
  if (!subject) {
    throw new NotFoundError('Subject');
  }

  const percentage = (attendedClasses / totalClasses) * 100;
  const status = calculateStatus(percentage);
  const mustAttend = Math.max(0, Math.ceil((0.75 * totalClasses - attendedClasses) / 0.75));

  const record = await prisma.attendance.create({
    data: {
      userId,
      subjectId,
      attendedClasses,
      totalClasses,
      attendancePercentage: Math.round(percentage * 100) / 100,
      safeLeaves: safeLeaves ?? 0,
      mustAttend,
      status,
    },
    include: {
      subject: {
        select: { id: true, subjectName: true, subjectCode: true },
      },
    },
  });

  res.status(201).json({ status: 'success', data: { attendance: record } });
}

export async function updateAttendance(req: Request, res: Response): Promise<void> {
  const userId = req.user!.userId;
  const attendanceId = parseInt(String(req.params.id), 10);

  const existing = await prisma.attendance.findFirst({
    where: { id: attendanceId, userId },
  });
  if (!existing) {
    throw new NotFoundError('Attendance record');
  }

  const attendedClasses = req.body.attendedClasses ?? existing.attendedClasses;
  const totalClasses = req.body.totalClasses ?? existing.totalClasses;
  const safeLeaves = req.body.safeLeaves ?? existing.safeLeaves;

  const percentage = (attendedClasses / totalClasses) * 100;
  const status = calculateStatus(percentage);
  const mustAttend = Math.max(0, Math.ceil((0.75 * totalClasses - attendedClasses) / 0.75));

  const record = await prisma.attendance.update({
    where: { id: attendanceId },
    data: {
      attendedClasses,
      totalClasses,
      attendancePercentage: Math.round(percentage * 100) / 100,
      safeLeaves,
      mustAttend,
      status,
    },
    include: {
      subject: {
        select: { id: true, subjectName: true, subjectCode: true },
      },
    },
  });

  res.json({ status: 'success', data: { attendance: record } });
}

export async function deleteAttendance(req: Request, res: Response): Promise<void> {
  const userId = req.user!.userId;
  const attendanceId = parseInt(String(req.params.id), 10);

  const existing = await prisma.attendance.findFirst({
    where: { id: attendanceId, userId },
  });
  if (!existing) {
    throw new NotFoundError('Attendance record');
  }

  await prisma.attendance.delete({ where: { id: attendanceId } });

  res.json({ status: 'success', data: null });
}

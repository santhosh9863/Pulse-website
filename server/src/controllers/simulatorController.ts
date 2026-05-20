import { Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../utils/prisma';
import { NotFoundError, ValidationError } from '../utils/errors';
import { AttendanceStatus } from '@prisma/client';

export const runSimulationSchema = z.object({
  subjectId: z.number().int(),
  actionType: z.enum(['add', 'skip']),
  hoursChanged: z.number().int().min(1).max(100),
});

function calculateStatus(percentage: number): AttendanceStatus {
  if (percentage >= 75) return 'safe';
  if (percentage >= 65) return 'warning';
  return 'danger';
}

export async function runSimulation(req: Request, res: Response): Promise<void> {
  const userId = req.user!.userId;
  const { subjectId, actionType, hoursChanged } = req.body;

  const attendance = await prisma.attendance.findFirst({
    where: { userId, subjectId },
    include: { subject: { select: { subjectName: true } } },
  });

  if (!attendance) {
    throw new NotFoundError('Attendance record');
  }

  let predictedAttended = attendance.attendedClasses;
  let predictedTotal = attendance.totalClasses;

  if (actionType === 'add') {
    predictedAttended += hoursChanged;
    predictedTotal += hoursChanged;
  } else {
    predictedTotal += hoursChanged;
  }

  if (predictedTotal === 0) {
    throw new ValidationError('Total classes cannot be zero');
  }

  const predictedPercentage = (predictedAttended / predictedTotal) * 100;

  const log = await prisma.simulatorLog.create({
    data: {
      userId,
      subjectId,
      actionType,
      hoursChanged,
      predictedPercentage: Math.round(predictedPercentage * 100) / 100,
    },
    include: {
      subject: { select: { subjectName: true, subjectCode: true } },
    },
  });

  res.status(201).json({
    status: 'success',
    data: {
      simulation: {
        id: log.id,
        subjectName: log.subject.subjectName,
        subjectCode: log.subject.subjectCode,
        actionType: log.actionType,
        hoursChanged: log.hoursChanged,
        predictedPercentage: log.predictedPercentage,
        originalPercentage: attendance.attendancePercentage,
        currentStatus: attendance.status,
        predictedStatus: calculateStatus(predictedPercentage),
      },
    },
  });
}

export async function getHistory(req: Request, res: Response): Promise<void> {
  const userId = parseInt(String(req.params.userId), 10);

  const logs = await prisma.simulatorLog.findMany({
    where: { userId },
    include: {
      subject: { select: { subjectName: true, subjectCode: true } },
    },
    orderBy: { createdAt: 'desc' },
    take: 50,
  });

  res.json({ status: 'success', data: { history: logs } });
}

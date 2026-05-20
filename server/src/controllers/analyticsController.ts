import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';

export async function getUserAnalytics(req: Request, res: Response): Promise<void> {
  const userId = parseInt(String(req.params.userId), 10);

  const attendanceRecords = await prisma.attendance.findMany({
    where: { userId },
    include: {
      subject: {
        select: { id: true, subjectName: true, subjectCode: true },
      },
    },
  });

  const totalSubjects = attendanceRecords.length;
  const average =
    totalSubjects > 0
      ? attendanceRecords.reduce((sum, r) => sum + (r.attendancePercentage ?? 0), 0) / totalSubjects
      : 0;

  const safeCount = attendanceRecords.filter((r) => r.status === 'safe').length;
  const warningCount = attendanceRecords.filter((r) => r.status === 'warning').length;
  const dangerCount = attendanceRecords.filter((r) => r.status === 'danger').length;

  let highestSubject = '';
  let lowestSubject = '';
  if (totalSubjects > 0) {
    const sorted = [...attendanceRecords].sort(
      (a, b) => (b.attendancePercentage ?? 0) - (a.attendancePercentage ?? 0)
    );
    highestSubject = sorted[0].subject.subjectName;
    lowestSubject = sorted[sorted.length - 1].subject.subjectName;
  }

  res.json({
    status: 'success',
    data: {
      analytics: {
        averageAttendance: Math.round(average * 100) / 100,
        totalSubjects,
        highestSubject,
        lowestSubject,
        safeCount,
        warningCount,
        dangerCount,
      },
    },
  });
}

export async function recalculateAnalytics(req: Request, res: Response): Promise<void> {
  const userId = req.user!.userId;

  const attendanceRecords = await prisma.attendance.findMany({
    where: { userId },
  });

  const total = attendanceRecords.length;
  const avg =
    total > 0
      ? attendanceRecords.reduce((s, r) => s + (r.attendancePercentage ?? 0), 0) / total
      : 0;

  const safeCount = attendanceRecords.filter((r) => r.status === 'safe').length;
  const warningCount = attendanceRecords.filter((r) => r.status === 'warning').length;
  const dangerCount = attendanceRecords.filter((r) => r.status === 'danger').length;

  let highest = '';
  let lowest = '';
  if (total > 0) {
    const withSubjects = await prisma.attendance.findMany({
      where: { userId },
      include: { subject: { select: { subjectName: true } } },
      orderBy: { attendancePercentage: 'desc' },
    });
    highest = withSubjects[0]?.subject.subjectName ?? '';
    lowest = withSubjects[withSubjects.length - 1]?.subject.subjectName ?? '';
  }

  const analytics = await prisma.analytics.upsert({
    where: { userId },
    create: {
      userId,
      averageAttendance: Math.round(avg * 100) / 100,
      highestSubject: highest,
      lowestSubject: lowest,
      safeCount,
      warningCount,
      dangerCount,
    },
    update: {
      averageAttendance: Math.round(avg * 100) / 100,
      highestSubject: highest,
      lowestSubject: lowest,
      safeCount,
      warningCount,
      dangerCount,
    },
  });

  res.json({ status: 'success', data: { analytics } });
}

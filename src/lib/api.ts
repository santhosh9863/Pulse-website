const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

interface ApiResponse<T> {
  status: 'success' | 'error';
  data: T;
  message?: string;
}

type RequestInterceptor = (config: RequestInit & { url: string }) => RequestInit & { url: string };
type ResponseInterceptor = (response: Response) => Response | Promise<Response>;

let requestInterceptor: RequestInterceptor | null = null;
let responseInterceptor: ResponseInterceptor | null = null;

export function setRequestInterceptor(interceptor: RequestInterceptor) {
  requestInterceptor = interceptor;
}

export function setResponseInterceptor(interceptor: ResponseInterceptor) {
  responseInterceptor = interceptor;
}

export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  let config: RequestInit & { url: string } = {
    ...options,
    url: `${API_BASE}${endpoint}`,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  if (requestInterceptor) {
    config = requestInterceptor(config);
  }

  let response = await fetch(config.url, {
    ...config,
    headers: config.headers,
  });

  if (responseInterceptor) {
    response = await responseInterceptor(response);
  }

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new ApiError(response.status, body.message || `Request failed with status ${response.status}`);
  }

  const body: ApiResponse<T> = await response.json();
  return body.data;
}

export function setAuthToken(token: string | null) {
  setRequestInterceptor((config) => {
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      };
    }
    return config;
  });
}

export function clearAuthToken() {
  setRequestInterceptor((config) => config);
}

export const api = {
  get<T>(endpoint: string) {
    return request<T>(endpoint, { method: 'GET' });
  },

  post<T>(endpoint: string, body?: unknown) {
    return request<T>(endpoint, {
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    });
  },

  put<T>(endpoint: string, body?: unknown) {
    return request<T>(endpoint, {
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
    });
  },

  delete<T>(endpoint: string) {
    return request<T>(endpoint, { method: 'DELETE' });
  },
};

export interface User {
  id: number;
  fullName: string;
  email: string;
  role: string;
  universityId?: string;
  semester?: number;
  department?: string;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface Subject {
  id: number;
  subjectName: string;
  subjectCode: string;
  semester: number;
  department?: string;
}

export interface AttendanceRecord {
  id: number;
  userId: number;
  subjectId: number;
  attendedClasses: number;
  totalClasses: number;
  attendancePercentage: number;
  safeLeaves: number;
  mustAttend: number;
  status: 'safe' | 'warning' | 'danger';
  subject: {
    id: number;
    subjectName: string;
    subjectCode: string;
  };
  updatedAt: string;
}

export interface Analytics {
  averageAttendance: number;
  totalSubjects: number;
  highestSubject: string;
  lowestSubject: string;
  safeCount: number;
  warningCount: number;
  dangerCount: number;
}

export interface SimulatorResult {
  id: number;
  subjectName: string;
  subjectCode: string;
  actionType: string;
  hoursChanged: number;
  predictedPercentage: number;
  originalPercentage: number;
  currentStatus: string;
  predictedStatus: string;
}

export interface SimulatorHistory {
  id: number;
  userId: number;
  subjectId: number;
  actionType: string;
  hoursChanged: number;
  predictedPercentage: number;
  subject: {
    subjectName: string;
    subjectCode: string;
  };
  createdAt: string;
}

export const authApi = {
  register(data: { fullName: string; email: string; password: string; universityId?: string; semester?: number; department?: string }) {
    return api.post<AuthResponse>('/auth/register', data);
  },
  login(data: { email: string; password: string }) {
    return api.post<AuthResponse>('/auth/login', data);
  },
  getMe() {
    return api.get<{ user: User }>('/auth/me');
  },
};

export const attendanceApi = {
  getUserAttendance(userId: number) {
    return api.get<{ attendance: AttendanceRecord[] }>(`/attendance/user/${userId}`);
  },
  createAttendance(data: { subjectId: number; attendedClasses: number; totalClasses: number; safeLeaves?: number }) {
    return api.post<{ attendance: AttendanceRecord }>('/attendance', data);
  },
  updateAttendance(id: number, data: { attendedClasses?: number; totalClasses?: number; safeLeaves?: number }) {
    return api.put<{ attendance: AttendanceRecord }>(`/attendance/${id}`, data);
  },
  deleteAttendance(id: number) {
    return api.delete<null>(`/attendance/${id}`);
  },
};

export const analyticsApi = {
  getUserAnalytics(userId: number) {
    return api.get<{ analytics: Analytics }>(`/analytics/user/${userId}`);
  },
  recalculate() {
    return api.post<{ analytics: Analytics }>('/analytics/recalculate');
  },
};

export const simulatorApi = {
  runSimulation(data: { subjectId: number; actionType: 'add' | 'skip'; hoursChanged: number }) {
    return api.post<{ simulation: SimulatorResult }>('/simulator/run', data);
  },
  getHistory(userId: number) {
    return api.get<{ history: SimulatorHistory[] }>(`/simulator/history/${userId}`);
  },
};

export const subjectApi = {
  getUserSubjects(userId: number) {
    return api.get<{ subjects: Subject[] }>(`/subjects/user/${userId}`);
  },
  createSubject(data: { subjectName: string; subjectCode: string; semester: number; department?: string }) {
    return api.post<{ subject: Subject }>('/subjects', data);
  },
  deleteSubject(id: number) {
    return api.delete<null>(`/subjects/${id}`);
  },
};

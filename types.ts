export enum View {
  DASHBOARD = 'Dashboard',
  EMPLOYEE_MIS = 'Employee MIS',
  ATTENDANCE = 'Attendance',
  TASKS = 'Tasks',
  PLANNER = 'Planner',
  RECRUITMENT = 'Recruitment',
  PERFORMANCE = 'Performance',
  RETENTION = 'Retention',
  TRAINING = 'Training'
}

export enum TaskCategory {
  HR = 'HR',
  ADMIN = 'Admin',
  COMPLIANCE = 'Compliance',
  MEETING = 'Meeting'
}

export interface Task {
  id: string;
  title: string;
  category: TaskCategory;
  completed: boolean;
  dueDate: string;
}

export enum CandidateStatus {
  APPLIED = 'Applied',
  SHORTLISTED = 'Shortlisted',
  INTERVIEWED = 'Interviewed',
  SELECTED = 'Selected',
  JOINED = 'Joined'
}

export interface Candidate {
  id: string;
  name: string;
  role: string;
  status: CandidateStatus;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  location: string;
  status: 'Active' | 'On Leave' | 'Terminated';
  kpiScore: number; // 0-100
  satisfactionScore: number; // 1-10
  riskLevel: 'Low' | 'Medium' | 'High';
  joinedDate: string;
}

export interface TrainingSession {
  id: string;
  topic: string;
  date: string;
  assignedCount: number;
  completionPercentage: number;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  checkIn: string;
  checkOut: string | null;
  status: 'Present' | 'Late' | 'Absent' | 'Half Day';
  source: 'Web Portal' | 'Mobile App (iOS)' | 'Mobile App (Android)' | 'Biometric';
  location?: string; // e.g. "HQ Office" or GPS coords
}
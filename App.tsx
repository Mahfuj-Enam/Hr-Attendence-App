import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './views/Dashboard';
import EmployeeMIS from './views/EmployeeMIS';
import Attendance from './views/Attendance';
import Tasks from './views/Tasks';
import Planner from './views/Planner';
import Recruitment from './views/Recruitment';
import Performance from './views/Performance';
import Retention from './views/Retention';
import Training from './views/Training';
import { View, Employee, Task, Candidate, CandidateStatus, TaskCategory } from './types';
import { Sun, Moon, Bell } from 'lucide-react';

// Mock Data Generators with expanded fields for MIS
const generateEmployees = (): Employee[] => [
  { id: '1', name: 'Alice Johnson', role: 'Software Engineer', department: 'IT', kpiScore: 88, satisfactionScore: 8, riskLevel: 'Low', joinedDate: '2021-03-15', email: 'alice.j@nexus.hr', phone: '+1 (555) 101-2020', location: 'New York, USA', status: 'Active' },
  { id: '2', name: 'Bob Smith', role: 'HR Manager', department: 'HR', kpiScore: 92, satisfactionScore: 9, riskLevel: 'Low', joinedDate: '2020-01-10', email: 'bob.smith@nexus.hr', phone: '+1 (555) 303-4040', location: 'London, UK', status: 'Active' },
  { id: '3', name: 'Charlie Brown', role: 'Sales Rep', department: 'Sales', kpiScore: 65, satisfactionScore: 4, riskLevel: 'High', joinedDate: '2022-06-20', email: 'charlie.b@nexus.hr', phone: '+1 (555) 505-6060', location: 'Austin, USA', status: 'On Leave' },
  { id: '4', name: 'Diana Prince', role: 'Marketing Lead', department: 'Marketing', kpiScore: 78, satisfactionScore: 6, riskLevel: 'Medium', joinedDate: '2019-11-05', email: 'diana.p@nexus.hr', phone: '+1 (555) 707-8080', location: 'New York, USA', status: 'Active' },
  { id: '5', name: 'Evan Wright', role: 'DevOps', department: 'IT', kpiScore: 45, satisfactionScore: 5, riskLevel: 'High', joinedDate: '2023-01-15', email: 'evan.w@nexus.hr', phone: '+1 (555) 909-0000', location: 'Remote', status: 'Active' },
];

const generateTasks = (): Task[] => [
  { id: '1', title: 'Review candidates for Sr. Dev', category: TaskCategory.HR, completed: false, dueDate: new Date().toISOString() },
  { id: '2', title: 'Monthly Payroll Audit', category: TaskCategory.ADMIN, completed: true, dueDate: new Date().toISOString() },
];

const generateCandidates = (): Candidate[] => [
  { id: '1', name: 'John Doe', role: 'Frontend Dev', status: CandidateStatus.APPLIED },
  { id: '2', name: 'Jane Smith', role: 'Product Manager', status: CandidateStatus.INTERVIEWED },
  { id: '3', name: 'Mike Ross', role: 'Legal Consultant', status: CandidateStatus.SHORTLISTED },
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  
  // Data State with simplified persistence checks
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [candidates, setCandidates] = useState<Candidate[]>([]);

  // Initialize Data
  useEffect(() => {
    const savedEmp = localStorage.getItem('hr_employees');
    const savedTasks = localStorage.getItem('hr_tasks');
    const savedCand = localStorage.getItem('hr_candidates');

    if (savedEmp) {
      // Migration logic for old data to include new MIS fields
      const parsed = JSON.parse(savedEmp);
      const migrated = parsed.map((e: any) => ({
        ...e,
        email: e.email || `${e.name.toLowerCase().split(' ')[0]}@nexus.hr`,
        phone: e.phone || '+1 (555) 000-0000',
        location: e.location || 'HQ',
        status: e.status || 'Active'
      }));
      setEmployees(migrated);
    } else {
      setEmployees(generateEmployees());
    }

    setTasks(savedTasks ? JSON.parse(savedTasks) : generateTasks());
    setCandidates(savedCand ? JSON.parse(savedCand) : generateCandidates());
  }, []);

  // Save Data on Change
  useEffect(() => {
    if (employees.length > 0) localStorage.setItem('hr_employees', JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    if (tasks.length > 0) localStorage.setItem('hr_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    if (candidates.length > 0) localStorage.setItem('hr_candidates', JSON.stringify(candidates));
  }, [candidates]);

  // Theme Toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const renderView = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return <Dashboard employees={employees} tasks={tasks} candidates={candidates} />;
      case View.EMPLOYEE_MIS:
        return <EmployeeMIS employees={employees} setEmployees={setEmployees} />;
      case View.ATTENDANCE:
        return <Attendance />;
      case View.TASKS:
        return <Tasks tasks={tasks} setTasks={setTasks} />;
      case View.PLANNER:
        return <Planner tasks={tasks} />;
      case View.RECRUITMENT:
        return <Recruitment candidates={candidates} setCandidates={setCandidates} />;
      case View.PERFORMANCE:
        return <Performance employees={employees} setEmployees={setEmployees} />;
      case View.RETENTION:
        return <Retention employees={employees} />;
      case View.TRAINING:
        return <Training />;
      default:
        return <Dashboard employees={employees} tasks={tasks} candidates={candidates} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
      <Sidebar 
        currentView={currentView} 
        onChangeView={setCurrentView} 
        isOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-6 shadow-sm z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="md:hidden text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 p-2 rounded-lg"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <h1 className="text-xl font-semibold text-slate-800 dark:text-white hidden sm:block">{currentView}</h1>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-slate-500 hover:text-amber-500 dark:text-slate-400 dark:hover:text-amber-400 transition-colors"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shadow-md">
              HR
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 custom-scrollbar">
          {renderView()}
        </main>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #cbd5e1;
          border-radius: 20px;
        }
        .dark .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #475569;
        }
      `}</style>
    </div>
  );
};

export default App;
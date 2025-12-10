import React from 'react';
import { View } from '../types';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Calendar, 
  Users, 
  TrendingUp, 
  HeartHandshake, 
  GraduationCap,
  UserCog,
  Clock,
  X
} from 'lucide-react';

interface SidebarProps {
  currentView: View;
  onChangeView: (view: View) => void;
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView, isOpen, toggleSidebar }) => {
  const menuItems = [
    { view: View.DASHBOARD, icon: LayoutDashboard, label: 'Dashboard' },
    { view: View.EMPLOYEE_MIS, icon: UserCog, label: 'Employee MIS' },
    { view: View.ATTENDANCE, icon: Clock, label: 'Attendance' },
    { view: View.TASKS, icon: CheckSquare, label: 'Daily Tasks' },
    { view: View.PLANNER, icon: Calendar, label: 'Planner' },
    { view: View.RECRUITMENT, icon: Users, label: 'Recruitment' },
    { view: View.PERFORMANCE, icon: TrendingUp, label: 'Performance' },
    { view: View.RETENTION, icon: HeartHandshake, label: 'Retention' },
    { view: View.TRAINING, icon: GraduationCap, label: 'Training' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-20 md:hidden transition-opacity duration-200 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={toggleSidebar}
      />

      {/* Sidebar Container */}
      <aside 
        className={`fixed top-0 left-0 z-30 h-full w-64 bg-white dark:bg-slate-800 shadow-xl transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:shadow-none border-r border-slate-200 dark:border-slate-700 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2 font-bold text-xl text-primary-600 dark:text-primary-400">
            <Users className="w-6 h-6" />
            <span>HR Nexus</span>
          </div>
          <button onClick={toggleSidebar} className="md:hidden text-slate-500 hover:text-slate-700 dark:text-slate-400">
            <X size={24} />
          </button>
        </div>

        <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100vh-4rem)]">
          {menuItems.map((item) => (
            <button
              key={item.view}
              onClick={() => {
                onChangeView(item.view);
                if (window.innerWidth < 768) toggleSidebar();
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 font-medium ${
                currentView === item.view
                  ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50'
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
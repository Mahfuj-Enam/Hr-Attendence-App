import React from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { Task } from '../types';

interface PlannerProps {
  tasks: Task[];
}

const Planner: React.FC<PlannerProps> = ({ tasks }) => {
  const [currentDate, setCurrentDate] = React.useState(new Date());

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Add padding days for grid alignment (simple version)
  const startDay = monthStart.getDay();
  const paddingDays = Array(startDay).fill(null);

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  const objectives = [
    { id: 1, title: 'Q1 Compliance Audit', status: 'Pending' },
    { id: 2, title: 'Annual Team Retreat', status: 'Completed' },
    { id: 3, title: 'Salary Review Process', status: 'In Progress' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Calendar */}
        <div className="lg:w-2/3 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
              {format(currentDate, 'MMMM yyyy')}
            </h2>
            <div className="flex gap-2">
              <button onClick={prevMonth} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-slate-600 dark:text-slate-300">
                <ChevronLeft size={20} />
              </button>
              <button onClick={nextMonth} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-slate-600 dark:text-slate-300">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center text-sm font-semibold text-slate-500 dark:text-slate-400 py-2">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {paddingDays.map((_, i) => (
              <div key={`padding-${i}`} className="h-24 bg-slate-50/50 dark:bg-slate-900/20 rounded-lg" />
            ))}
            {daysInMonth.map(date => {
              const dayTasks = tasks.filter(t => isSameDay(new Date(t.dueDate), date));
              const isToday = isSameDay(date, new Date());
              return (
                <div 
                  key={date.toString()} 
                  className={`h-24 p-2 rounded-lg border border-slate-100 dark:border-slate-700 flex flex-col gap-1 transition-colors ${isToday ? 'bg-blue-50 dark:bg-blue-900/20 ring-1 ring-blue-400' : 'bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/50'}`}
                >
                  <span className={`text-sm font-medium w-6 h-6 flex items-center justify-center rounded-full ${isToday ? 'bg-blue-500 text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                    {format(date, 'd')}
                  </span>
                  <div className="flex-1 overflow-y-auto custom-scrollbar">
                    {dayTasks.map(task => (
                      <div key={task.id} className="text-[10px] truncate bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200 px-1 py-0.5 rounded mb-1">
                        {task.title}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Yearly Objectives Side Panel */}
        <div className="lg:w-1/3 space-y-6">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
            <h3 className="text-lg font-bold flex items-center gap-2 mb-4">
              <Star className="fill-current" size={20} /> Yearly Objectives
            </h3>
            <ul className="space-y-4">
              {objectives.map(obj => (
                <li key={obj.id} className="flex items-center gap-3 bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                  <div className={`w-3 h-3 rounded-full ${obj.status === 'Completed' ? 'bg-green-400' : obj.status === 'In Progress' ? 'bg-yellow-400' : 'bg-white/50'}`} />
                  <span className="font-medium">{obj.title}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
             <h3 className="font-bold text-slate-800 dark:text-white mb-4">Monthly Focus</h3>
             <div className="space-y-3">
               <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                 <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Compliance</p>
                 <p className="text-xs text-slate-500 dark:text-slate-400">Update safety protocols</p>
               </div>
               <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                 <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Engagement</p>
                 <p className="text-xs text-slate-500 dark:text-slate-400">Q2 Team Building Event</p>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Planner;

import React, { useState } from 'react';
import { TrainingSession } from '../types';
import { BookOpen, Plus, Users, Calendar } from 'lucide-react';

const Training: React.FC = () => {
  const [sessions, setSessions] = useState<TrainingSession[]>([
    { id: '1', topic: 'Workplace Safety Protocol', date: '2023-11-15', assignedCount: 12, completionPercentage: 85 },
    { id: '2', topic: 'Advanced Excel Workshop', date: '2023-11-20', assignedCount: 5, completionPercentage: 40 },
    { id: '3', topic: 'Diversity & Inclusion', date: '2023-12-01', assignedCount: 45, completionPercentage: 10 },
  ]);

  const addSession = () => {
    // Simple mock add
    const newSession: TrainingSession = {
      id: Date.now().toString(),
      topic: 'New Training Module',
      date: new Date().toISOString().split('T')[0],
      assignedCount: 0,
      completionPercentage: 0
    };
    setSessions([...sessions, newSession]);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Training & Development</h2>
        <button onClick={addSession} className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
          <Plus size={20} /> Create Session
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sessions.map(session => (
          <div key={session.id} className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <BookOpen className="text-primary-600 dark:text-primary-400" size={24} />
              </div>
              <span className={`px-2 py-1 rounded text-xs font-medium ${session.completionPercentage === 100 ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}`}>
                {session.completionPercentage === 100 ? 'Completed' : 'Active'}
              </span>
            </div>
            
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">{session.topic}</h3>
            
            <div className="space-y-3 mt-auto">
              <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <Calendar size={16} />
                <span>{session.date}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <Users size={16} />
                <span>{session.assignedCount} Employees Assigned</span>
              </div>
              
              <div className="mt-4">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-600 dark:text-slate-300">Completion</span>
                  <span className="font-bold text-slate-800 dark:text-white">{session.completionPercentage}%</span>
                </div>
                <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary-500 rounded-full transition-all duration-500"
                    style={{ width: `${session.completionPercentage}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Training;

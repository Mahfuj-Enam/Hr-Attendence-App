import React, { useState } from 'react';
import { Employee } from '../types';
import { Star, TrendingUp, AlertCircle, Search } from 'lucide-react';

interface PerformanceProps {
  employees: Employee[];
  setEmployees: (emp: Employee[]) => void;
}

const Performance: React.FC<PerformanceProps> = ({ employees, setEmployees }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempScore, setTempScore] = useState(0);

  const updateScore = (id: string, newScore: number) => {
    // Simple logic: If KPI score drops below 50, risk increases
    const risk: 'Low' | 'Medium' | 'High' = newScore < 50 ? 'High' : newScore < 80 ? 'Medium' : 'Low';
    
    setEmployees(employees.map(e => 
      e.id === id ? { ...e, kpiScore: newScore, riskLevel: risk } : e
    ));
    setEditingId(null);
  };

  const filtered = employees.filter(e => e.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Performance Tracking</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search employee..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 outline-none w-full sm:w-64"
          />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700">
                <th className="p-4 font-semibold text-slate-600 dark:text-slate-300">Employee</th>
                <th className="p-4 font-semibold text-slate-600 dark:text-slate-300">Department</th>
                <th className="p-4 font-semibold text-slate-600 dark:text-slate-300">KPI Score</th>
                <th className="p-4 font-semibold text-slate-600 dark:text-slate-300">Risk Level</th>
                <th className="p-4 font-semibold text-slate-600 dark:text-slate-300 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(emp => (
                <tr key={emp.id} className="border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="p-4">
                    <div className="font-medium text-slate-800 dark:text-white">{emp.name}</div>
                    <div className="text-xs text-slate-500">{emp.role}</div>
                  </td>
                  <td className="p-4 text-slate-600 dark:text-slate-300">{emp.department}</td>
                  <td className="p-4">
                    {editingId === emp.id ? (
                      <div className="flex items-center gap-2">
                        <input 
                          type="number" 
                          min="0" max="100"
                          value={tempScore}
                          onChange={(e) => setTempScore(Number(e.target.value))}
                          className="w-16 p-1 rounded border border-slate-300 dark:border-slate-600 bg-transparent text-sm"
                        />
                        <button onClick={() => updateScore(emp.id, tempScore)} className="text-green-500 hover:text-green-600 font-bold">✓</button>
                        <button onClick={() => setEditingId(null)} className="text-slate-400 hover:text-slate-500">✕</button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <div className="w-full max-w-[100px] h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${emp.kpiScore >= 80 ? 'bg-green-500' : emp.kpiScore >= 50 ? 'bg-amber-500' : 'bg-rose-500'}`}
                            style={{ width: `${emp.kpiScore}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{emp.kpiScore}%</span>
                      </div>
                    )}
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      emp.riskLevel === 'Low' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                      emp.riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300' :
                      'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                    }`}>
                      {emp.riskLevel === 'High' && <AlertCircle size={12} />}
                      {emp.riskLevel}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button 
                      onClick={() => {
                        setEditingId(emp.id);
                        setTempScore(emp.kpiScore);
                      }}
                      className="text-primary-600 hover:text-primary-700 dark:text-primary-400 font-medium text-sm"
                    >
                      Rate
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Performance;

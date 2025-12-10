import React from 'react';
import { Employee } from '../types';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ScatterChart, Scatter, ZAxis
} from 'recharts';
import { AlertTriangle, Smile, TrendingDown } from 'lucide-react';

interface RetentionProps {
  employees: Employee[];
}

const Retention: React.FC<RetentionProps> = ({ employees }) => {
  const avgSatisfaction = (employees.reduce((acc, curr) => acc + curr.satisfactionScore, 0) / employees.length).toFixed(1);
  const highRiskCount = employees.filter(e => e.riskLevel === 'High').length;
  
  // Predict attrition logic: Risk Score = (10 - Satisfaction) * 10
  // Display scatter plot of KPI vs Satisfaction
  const scatterData = employees.map(e => ({
    name: e.name,
    satisfaction: e.satisfactionScore,
    performance: e.kpiScore,
    risk: e.riskLevel
  }));

  // Dummy monthly trend
  const trendData = [
    { month: 'Jan', rate: 98 },
    { month: 'Feb', rate: 97 },
    { month: 'Mar', rate: 98 },
    { month: 'Apr', rate: 96 },
    { month: 'May', rate: 95 },
    { month: 'Jun', rate: 96 },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Retention Analytics</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg text-indigo-600 dark:text-indigo-300">
              <Smile size={24} />
            </div>
            <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-200">Avg Satisfaction</h3>
          </div>
          <p className="text-3xl font-bold text-slate-800 dark:text-white">{avgSatisfaction}<span className="text-lg text-slate-400">/10</span></p>
          <p className="text-xs text-green-500 mt-1 flex items-center">↑ 0.2 from last month</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-rose-100 dark:bg-rose-900/30 rounded-lg text-rose-600 dark:text-rose-300">
              <AlertTriangle size={24} />
            </div>
            <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-200">At Risk Employees</h3>
          </div>
          <p className="text-3xl font-bold text-slate-800 dark:text-white">{highRiskCount}</p>
          <p className="text-xs text-slate-400 mt-1">Predicted based on satisfaction & KPI</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg text-emerald-600 dark:text-emerald-300">
              <TrendingDown size={24} />
            </div>
            <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-200">Attrition Rate</h3>
          </div>
          <p className="text-3xl font-bold text-slate-800 dark:text-white">4%</p>
          <p className="text-xs text-slate-400 mt-1">Industry avg: 10%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-bold mb-4 text-slate-800 dark:text-white">Retention Trend (6 Months)</h3>
          <div className="h-64">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={trendData}>
                 <defs>
                   <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                     <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <XAxis dataKey="month" stroke="#9ca3af" />
                 <YAxis domain={[90, 100]} stroke="#9ca3af" />
                 <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                 <Tooltip contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#f3f4f6' }} />
                 <Area type="monotone" dataKey="rate" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRate)" />
               </AreaChart>
             </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-bold mb-4 text-slate-800 dark:text-white">Satisfaction vs Performance Matrix</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                <XAxis type="number" dataKey="satisfaction" name="Satisfaction" unit="/10" domain={[0, 10]} stroke="#9ca3af" />
                <YAxis type="number" dataKey="performance" name="KPI Score" unit="%" domain={[0, 100]} stroke="#9ca3af" />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#f3f4f6' }} />
                <Scatter name="Employees" data={scatterData} fill="#8884d8">
                  {scatterData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.risk === 'High' ? '#ef4444' : entry.risk === 'Medium' ? '#f59e0b' : '#10b981'} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2 text-xs">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span>Low Risk</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500"></span>Medium Risk</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500"></span>High Risk</span>
          </div>
        </div>
      </div>
    </div>
  );
};
// Helper for Scatter Chart cells
import { Cell } from 'recharts';

export default Retention;

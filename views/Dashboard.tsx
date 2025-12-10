import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line 
} from 'recharts';
import { Users, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { Employee, Task, Candidate, CandidateStatus } from '../types';

interface DashboardProps {
  employees: Employee[];
  tasks: Task[];
  candidates: Candidate[];
}

const Dashboard: React.FC<DashboardProps> = ({ employees, tasks, candidates }) => {
  const tasksDueToday = tasks.filter(t => new Date(t.dueDate).toDateString() === new Date().toDateString() && !t.completed).length;
  const retentionRisk = employees.filter(e => e.riskLevel === 'High').length;
  
  // Chart Data Preparation
  const deptData = employees.reduce((acc: any[], curr) => {
    const existing = acc.find(a => a.name === curr.department);
    if (existing) existing.value++;
    else acc.push({ name: curr.department, value: 1 });
    return acc;
  }, []);

  const recruitmentData = Object.values(CandidateStatus).map(status => ({
    name: status,
    value: candidates.filter(c => c.status === status).length
  }));

  const performanceData = employees.map(e => ({
    name: e.name.split(' ')[0],
    score: e.kpiScore
  })).slice(0, 7); // Show top 7 for brevity

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  const StatCard = ({ title, value, subtext, icon: Icon, color }: any) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <h3 className="text-2xl font-bold mt-2 text-slate-800 dark:text-white">{value}</h3>
          <p className="text-xs text-slate-400 mt-1">{subtext}</p>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Employees" 
          value={employees.length} 
          subtext="+4 this month"
          icon={Users}
          color="bg-blue-500"
        />
        <StatCard 
          title="Tasks Due Today" 
          value={tasksDueToday} 
          subtext="Keep up the pace!"
          icon={Clock}
          color="bg-amber-500"
        />
        <StatCard 
          title="Recruitment Pipeline" 
          value={candidates.length} 
          subtext="Active candidates"
          icon={CheckCircle}
          color="bg-emerald-500"
        />
        <StatCard 
          title="Retention Risk" 
          value={retentionRisk} 
          subtext="High risk employees"
          icon={AlertTriangle}
          color="bg-rose-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-bold mb-6 text-slate-800 dark:text-white">Employee Distribution by Dept</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={deptData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {deptData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#f3f4f6' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {deptData.map((entry, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                <span className="text-sm text-slate-600 dark:text-slate-300">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-bold mb-6 text-slate-800 dark:text-white">Performance Overview (KPI)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#f3f4f6' }}
                />
                <Bar dataKey="score" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

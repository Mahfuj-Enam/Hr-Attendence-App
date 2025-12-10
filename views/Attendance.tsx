import React, { useState } from 'react';
import { AttendanceRecord } from '../types';
import { 
  Smartphone, QrCode, MapPin, Wifi, Clock, CheckCircle, XCircle, AlertCircle, Filter, Search
} from 'lucide-react';

const Attendance: React.FC = () => {
  // Mock Data
  const [records, setRecords] = useState<AttendanceRecord[]>([
    { id: '1', employeeId: '1', employeeName: 'Alice Johnson', date: '2023-10-26', checkIn: '08:55 AM', checkOut: '05:30 PM', status: 'Present', source: 'Mobile App (iOS)', location: 'HQ - Entrance' },
    { id: '2', employeeId: '2', employeeName: 'Bob Smith', date: '2023-10-26', checkIn: '09:15 AM', checkOut: '06:00 PM', status: 'Late', source: 'Web Portal', location: 'IP: 192.168.1.45' },
    { id: '3', employeeId: '4', employeeName: 'Diana Prince', date: '2023-10-26', checkIn: '08:45 AM', checkOut: '05:15 PM', status: 'Present', source: 'Mobile App (Android)', location: 'Remote (GPS: 40.71, -74.00)' },
    { id: '4', employeeId: '3', employeeName: 'Charlie Brown', date: '2023-10-26', checkIn: '-', checkOut: '-', status: 'Absent', source: '-', location: '-' },
    { id: '5', employeeId: '5', employeeName: 'Evan Wright', date: '2023-10-26', checkIn: '10:00 AM', checkOut: '02:00 PM', status: 'Half Day', source: 'Biometric', location: 'HQ - 2nd Floor' },
  ]);

  const [filterStatus, setFilterStatus] = useState('All');
  const [showQrModal, setShowQrModal] = useState(false);

  const getStatusStyle = (status: string) => {
    switch(status) {
      case 'Present': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300';
      case 'Late': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300';
      case 'Absent': return 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300';
      case 'Half Day': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const filteredRecords = filterStatus === 'All' 
    ? records 
    : records.filter(r => r.status === filterStatus);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Attendance Management</h2>
           <p className="text-slate-500 dark:text-slate-400 text-sm">Monitor daily check-ins from Mobile, Web & Biometrics</p>
        </div>
        <button 
          onClick={() => setShowQrModal(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-sm"
        >
          <Smartphone size={18} /> Mobile App Connect
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-4">
          <div className="p-3 rounded-lg bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400">
            <CheckCircle size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Present Today</p>
            <p className="text-xl font-bold text-slate-800 dark:text-white">3</p>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-4">
          <div className="p-3 rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Late Arrivals</p>
            <p className="text-xl font-bold text-slate-800 dark:text-white">1</p>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-4">
          <div className="p-3 rounded-lg bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400">
            <XCircle size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Absent</p>
            <p className="text-xl font-bold text-slate-800 dark:text-white">1</p>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-4">
          <div className="p-3 rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
            <Smartphone size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Mobile Check-ins</p>
            <p className="text-xl font-bold text-slate-800 dark:text-white">2</p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Attendance Log Table */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
            <h3 className="font-bold text-slate-800 dark:text-white">Daily Logs</h3>
            <div className="flex gap-2">
              <select 
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="text-sm border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 rounded-lg px-2 py-1 outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="All">All Status</option>
                <option value="Present">Present</option>
                <option value="Late">Late</option>
                <option value="Absent">Absent</option>
              </select>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 dark:bg-slate-700/50">
                <tr>
                  <th className="p-3 font-semibold text-slate-600 dark:text-slate-300">Employee</th>
                  <th className="p-3 font-semibold text-slate-600 dark:text-slate-300">Check In</th>
                  <th className="p-3 font-semibold text-slate-600 dark:text-slate-300">Check Out</th>
                  <th className="p-3 font-semibold text-slate-600 dark:text-slate-300">Source</th>
                  <th className="p-3 font-semibold text-slate-600 dark:text-slate-300">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecords.map(record => (
                  <tr key={record.id} className="border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30">
                    <td className="p-3 font-medium text-slate-800 dark:text-white">{record.employeeName}</td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">{record.checkIn}</td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">{record.checkOut}</td>
                    <td className="p-3">
                      <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                        {record.source.includes('Mobile') ? <Smartphone size={14} /> : 
                         record.source.includes('Web') ? <Wifi size={14} /> : 
                         record.source === '-' ? null : <AlertCircle size={14} />}
                        <span className="truncate max-w-[100px]" title={record.location}>{record.source}</span>
                      </div>
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${getStatusStyle(record.status)}`}>
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile App Config Panel */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 flex flex-col h-fit">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400 rounded-xl">
              <Smartphone size={28} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 dark:text-white">Mobile Settings</h3>
              <p className="text-xs text-slate-500">Configure remote access</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-700 dark:text-slate-200">Geo-fencing</p>
                <p className="text-xs text-slate-400">Restrict clock-in to office GPS</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-700 dark:text-slate-200">Selfie Verification</p>
                <p className="text-xs text-slate-400">Require photo on clock-in</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
              </label>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg border border-slate-100 dark:border-slate-700">
              <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Company ID</p>
              <div className="flex justify-between items-center bg-white dark:bg-slate-800 p-2 rounded border border-slate-200 dark:border-slate-600">
                <code className="text-indigo-600 font-mono font-bold">NEXUS-HR-2024</code>
                <button className="text-xs text-slate-400 hover:text-indigo-600">Copy</button>
              </div>
              <p className="text-[10px] text-slate-400 mt-2">Share this ID with employees to login to the app.</p>
            </div>
          </div>
        </div>
      </div>

      {/* QR Code Modal */}
      {showQrModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-sm p-8 text-center relative">
            <button 
              onClick={() => setShowQrModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <XCircle size={24} />
            </button>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Mobile App Access</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Scan to download the Employee App</p>
            
            <div className="w-48 h-48 bg-white p-2 mx-auto mb-6 border-4 border-slate-900 rounded-xl flex items-center justify-center">
              <QrCode size={160} className="text-slate-900" />
            </div>
            
            <div className="space-y-2">
               <button className="w-full bg-slate-900 text-white py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2">
                 <Smartphone size={16} /> Download for iOS
               </button>
               <button className="w-full bg-green-600 text-white py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2">
                 <Smartphone size={16} /> Download for Android
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Attendance;
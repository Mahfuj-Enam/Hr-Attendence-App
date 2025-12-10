import React, { useState } from 'react';
import { Candidate, CandidateStatus } from '../types';
import { Plus, User, MoreHorizontal, X } from 'lucide-react';

interface RecruitmentProps {
  candidates: Candidate[];
  setCandidates: (candidates: Candidate[]) => void;
}

const Recruitment: React.FC<RecruitmentProps> = ({ candidates, setCandidates }) => {
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [newCandidateName, setNewCandidateName] = useState('');
  const [newCandidateRole, setNewCandidateRole] = useState('');

  // Simple Drag and Drop implementation
  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, newStatus: CandidateStatus) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    setCandidates(candidates.map(c => c.id === id ? { ...c, status: newStatus } : c));
  };

  const addCandidate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCandidateName || !newCandidateRole) return;
    
    const newCandidate: Candidate = {
      id: Date.now().toString(),
      name: newCandidateName,
      role: newCandidateRole,
      status: CandidateStatus.APPLIED
    };
    
    setCandidates([...candidates, newCandidate]);
    setNewCandidateName('');
    setNewCandidateRole('');
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Recruitment Pipeline</h2>
        
        {/* Simple inline add form */}
        <form onSubmit={addCandidate} className="flex gap-2">
          <input 
            placeholder="Name" 
            value={newCandidateName}
            onChange={e => setNewCandidateName(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm outline-none focus:ring-2 focus:ring-primary-500"
          />
           <input 
            placeholder="Role" 
            value={newCandidateRole}
            onChange={e => setNewCandidateRole(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm outline-none focus:ring-2 focus:ring-primary-500"
          />
          <button type="submit" className="bg-primary-600 hover:bg-primary-700 text-white px-3 py-2 rounded-lg flex items-center gap-1">
            <Plus size={18} /> Add
          </button>
        </form>
      </div>

      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-6 h-full min-w-[1000px]">
          {Object.values(CandidateStatus).map(status => (
            <div 
              key={status}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, status)}
              className="flex-1 bg-slate-100 dark:bg-slate-800/50 rounded-xl p-4 flex flex-col border border-slate-200 dark:border-slate-700/50"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-slate-700 dark:text-slate-200">{status}</h3>
                <span className="bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs px-2 py-1 rounded-full">
                  {candidates.filter(c => c.status === status).length}
                </span>
              </div>
              
              <div className="flex-1 space-y-3 overflow-y-auto custom-scrollbar pr-1">
                {candidates.filter(c => c.status === status).map(candidate => (
                  <div 
                    key={candidate.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, candidate.id)}
                    onClick={() => setSelectedCandidate(candidate)}
                    className="bg-white dark:bg-slate-800 p-3 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 cursor-grab active:cursor-grabbing hover:border-primary-400 transition-colors"
                  >
                    <div className="flex justify-between items-start">
                      <h4 className="font-medium text-slate-800 dark:text-white">{candidate.name}</h4>
                      <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                        <MoreHorizontal size={16} />
                      </button>
                    </div>
                    <p className="text-xs text-primary-600 dark:text-primary-400 mt-1">{candidate.role}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="w-6 h-6 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center text-xs text-slate-500">
                        <User size={12} />
                      </div>
                      <span className="text-[10px] text-slate-400">2d ago</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Candidate Profile Modal */}
      {selectedCandidate && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md p-6 relative">
            <button 
              onClick={() => setSelectedCandidate(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X size={24} />
            </button>
            
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-primary-100 dark:bg-primary-900/50 rounded-full mx-auto flex items-center justify-center text-primary-600 dark:text-primary-400 mb-3">
                <User size={40} />
              </div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">{selectedCandidate.name}</h2>
              <p className="text-slate-500 dark:text-slate-400">{selectedCandidate.role}</p>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-50 dark:bg-slate-700/30 p-4 rounded-lg">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Current Stage</p>
                <p className="text-slate-800 dark:text-white font-medium">{selectedCandidate.status}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                 <button className="bg-primary-600 hover:bg-primary-700 text-white py-2 rounded-lg text-sm font-medium transition-colors">
                   Schedule Interview
                 </button>
                 <button className="border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 py-2 rounded-lg text-sm font-medium transition-colors">
                   View Resume
                 </button>
              </div>
              
              <div className="border-t border-slate-200 dark:border-slate-700 pt-4 mt-4">
                 <button 
                   onClick={() => {
                     setCandidates(candidates.filter(c => c.id !== selectedCandidate.id));
                     setSelectedCandidate(null);
                   }}
                   className="w-full text-rose-500 hover:text-rose-600 text-sm font-medium"
                  >
                   Reject Candidate
                 </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Recruitment;

import React, { useState } from 'react';
import { Task, TaskCategory } from '../types';
import { Plus, Trash2, CheckCircle, Circle, Tag } from 'lucide-react';

interface TasksProps {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
}

const Tasks: React.FC<TasksProps> = ({ tasks, setTasks }) => {
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<TaskCategory>(TaskCategory.HR);
  const [filter, setFilter] = useState<'All' | TaskCategory>('All');

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      title: newTaskTitle,
      category: newTaskCategory,
      completed: false,
      dueDate: new Date().toISOString()
    };

    setTasks([newTask, ...tasks]);
    setNewTaskTitle('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const filteredTasks = filter === 'All' ? tasks : tasks.filter(t => t.category === filter);

  const getCategoryColor = (cat: TaskCategory) => {
    switch (cat) {
      case TaskCategory.HR: return 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300';
      case TaskCategory.ADMIN: return 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300';
      case TaskCategory.COMPLIANCE: return 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300';
      case TaskCategory.MEETING: return 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Add Task Form */}
        <div className="w-full md:w-1/3 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 h-fit">
          <h2 className="text-xl font-bold mb-4 text-slate-800 dark:text-white">Add New Task</h2>
          <form onSubmit={addTask} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Title</label>
              <input 
                type="text" 
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="e.g. Update employee handbook"
                className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-transparent text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Category</label>
              <select 
                value={newTaskCategory}
                onChange={(e) => setNewTaskCategory(e.target.value as TaskCategory)}
                className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-transparent text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none"
              >
                {Object.values(TaskCategory).map(cat => (
                  <option key={cat} value={cat} className="dark:bg-slate-800">{cat}</option>
                ))}
              </select>
            </div>
            <button 
              type="submit" 
              className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white py-2 px-4 rounded-lg transition-colors font-medium"
            >
              <Plus size={18} /> Add Task
            </button>
          </form>
        </div>

        {/* Task List */}
        <div className="w-full md:w-2/3 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">Today's Tasks</h2>
            <div className="flex gap-2 overflow-x-auto pb-2">
              <button 
                onClick={() => setFilter('All')}
                className={`px-3 py-1 text-sm rounded-full whitespace-nowrap ${filter === 'All' ? 'bg-slate-800 text-white dark:bg-white dark:text-slate-900' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}`}
              >
                All
              </button>
              {Object.values(TaskCategory).map(cat => (
                <button 
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-1 text-sm rounded-full whitespace-nowrap ${filter === cat ? 'bg-slate-800 text-white dark:bg-white dark:text-slate-900' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredTasks.length === 0 ? (
              <div className="text-center py-12 text-slate-400">No tasks found. Time for a coffee? ☕</div>
            ) : (
              filteredTasks.map(task => (
                <div 
                  key={task.id} 
                  className={`group flex items-center justify-between p-4 rounded-lg border transition-all ${task.completed ? 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 opacity-75' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-600 hover:border-primary-400 dark:hover:border-primary-500'}`}
                >
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => toggleTask(task.id)}
                      className={`text-slate-400 hover:text-primary-600 transition-colors ${task.completed ? 'text-green-500' : ''}`}
                    >
                      {task.completed ? <CheckCircle size={22} /> : <Circle size={22} />}
                    </button>
                    <div>
                      <h4 className={`font-medium text-slate-800 dark:text-white ${task.completed ? 'line-through text-slate-500 dark:text-slate-500' : ''}`}>
                        {task.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-xs px-2 py-0.5 rounded-md font-medium ${getCategoryColor(task.category)}`}>
                          {task.category}
                        </span>
                        <span className="text-xs text-slate-400">{new Date(task.dueDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => deleteTask(task.id)}
                    className="text-slate-400 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all p-2"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tasks;

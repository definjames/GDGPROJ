import { useState } from 'react';
import { Search, Plus, Calendar, User, Tag, ChevronDown, X } from 'lucide-react';
import { Badge, ProgressBar } from '../components/UIComponents';
import { tasks } from '../data/mockData';

export default function Tasks() {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    const filtered = tasks.filter((t) => {
        const matchSearch = t.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchStatus = statusFilter === 'All' || t.status === statusFilter;
        return matchSearch && matchStatus;
    });

    const priorityConfig = {
        Critical: { variant: 'critical', color: 'danger' },
        High: { variant: 'danger', color: 'danger' },
        Medium: { variant: 'warning', color: 'warn' },
        Low: { variant: 'default', color: 'primary' },
    };

    const statusConfig = {
        'In Progress': { variant: 'primary', color: 'primary' },
        Pending: { variant: 'warning', color: 'warn' },
        Completed: { variant: 'success', color: 'accent' },
    };

    const tasksByStatus = {
        Pending: filtered.filter(t => t.status === 'Pending'),
        'In Progress': filtered.filter(t => t.status === 'In Progress'),
        Completed: filtered.filter(t => t.status === 'Completed'),
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Task Management</h1>
                    <p className="text-sm text-slate-500 mt-1">{tasks.length} total tasks</p>
                </div>
                <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white text-sm font-semibold rounded-xl hover:bg-primary-700 transition-all duration-200 hover:shadow-lg hover:shadow-primary-200">
                    <Plus className="w-4 h-4" /> Create Task
                </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 flex items-center gap-2 px-4 py-2.5 bg-white rounded-xl border border-slate-200 hover:border-primary-300 transition-colors group">
                    <Search className="w-4 h-4 text-slate-400 group-hover:text-primary-500 transition-colors" />
                    <input type="text" placeholder="Search tasks..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none w-full" />
                    {searchTerm && <button onClick={() => setSearchTerm('')}><X className="w-4 h-4 text-slate-400" /></button>}
                </div>
                <div className="relative">
                    <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
                        className="appearance-none px-4 py-2.5 pr-10 bg-white rounded-xl border border-slate-200 text-sm text-slate-700 font-medium cursor-pointer hover:border-primary-300 transition-colors outline-none">
                        <option value="All">All Status</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {Object.entries(tasksByStatus).map(([status, statusTasks]) => {
                    const sConfig = statusConfig[status] || statusConfig.Pending;
                    return (
                        <div key={status}>
                            <div className="flex items-center gap-2 mb-4">
                                <Badge variant={sConfig.variant}>{status}</Badge>
                                <span className="text-xs text-slate-400 font-medium">{statusTasks.length}</span>
                            </div>
                            <div className="space-y-3">
                                {statusTasks.map((task) => {
                                    const pConfig = priorityConfig[task.priority] || priorityConfig.Medium;
                                    return (
                                        <div key={task.id} className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-lg hover:shadow-slate-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-100 cursor-default group">
                                            <div className="flex items-center justify-between mb-3">
                                                <div className="flex items-center gap-1.5">
                                                    <Tag className="w-3 h-3 text-slate-400" />
                                                    <span className="text-[11px] text-slate-400 font-medium">{task.category}</span>
                                                </div>
                                                <Badge variant={pConfig.variant}>{task.priority}</Badge>
                                            </div>
                                            <h3 className="text-sm font-bold text-slate-800 mb-2 group-hover:text-primary-700 transition-colors">{task.title}</h3>
                                            <p className="text-xs text-slate-500 leading-relaxed mb-4 line-clamp-2">{task.description}</p>
                                            <div className="mb-4">
                                                <div className="flex items-center justify-between mb-1.5">
                                                    <span className="text-[11px] text-slate-500 font-medium">Progress</span>
                                                    <span className="text-[11px] font-bold text-slate-700">{task.progress}%</span>
                                                </div>
                                                <ProgressBar progress={task.progress} color={sConfig.color} size="sm" />
                                            </div>
                                            <div className="flex items-center justify-between pt-3 border-t border-slate-50">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-6 h-6 bg-gradient-to-br from-primary-400 to-primary-600 rounded-md flex items-center justify-center">
                                                        <span className="text-[9px] font-bold text-white">{task.assignedTo.split(' ').map(n => n[0]).join('')}</span>
                                                    </div>
                                                    <span className="text-[11px] text-slate-500">{task.assignedTo.split(' ')[0]}</span>
                                                </div>
                                                <div className="flex items-center gap-3 text-[11px] text-slate-400">
                                                    <span className="flex items-center gap-1"><User className="w-3 h-3" /> {task.volunteers}</span>
                                                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                                {statusTasks.length === 0 && (
                                    <div className="bg-slate-50 rounded-xl border border-dashed border-slate-200 py-10 text-center">
                                        <p className="text-sm text-slate-400">No tasks</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

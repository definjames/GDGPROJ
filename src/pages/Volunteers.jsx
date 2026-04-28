import { useState } from 'react';
import { Search, Filter, Plus, Mail, Phone, MapPin, Clock, CheckCircle2, ChevronDown, X } from 'lucide-react';
import { Badge } from '../components/UIComponents';
import { volunteers } from '../data/mockData';

export default function Volunteers() {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [selectedVolunteer, setSelectedVolunteer] = useState(null);

    const filtered = volunteers.filter((v) => {
        const matchSearch = v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            v.role.toLowerCase().includes(searchTerm.toLowerCase());
        const matchStatus = statusFilter === 'All' || v.status === statusFilter;
        return matchSearch && matchStatus;
    });

    const statusBadge = (status) => {
        const map = { Active: 'success', 'On Leave': 'warning', Inactive: 'default' };
        return <Badge variant={map[status] || 'default'}>{status}</Badge>;
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Volunteer Management</h1>
                    <p className="text-sm text-slate-500 mt-1">{volunteers.length} volunteers registered</p>
                </div>
                <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white text-sm 
        font-semibold rounded-xl hover:bg-primary-700 transition-all duration-200 hover:shadow-lg hover:shadow-primary-200">
                    <Plus className="w-4 h-4" />
                    Add Volunteer
                </button>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 flex items-center gap-2 px-4 py-2.5 bg-white rounded-xl border border-slate-200 
        hover:border-primary-300 transition-colors group">
                    <Search className="w-4 h-4 text-slate-400 group-hover:text-primary-500 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search volunteers by name or role..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none w-full"
                    />
                    {searchTerm && (
                        <button onClick={() => setSearchTerm('')}>
                            <X className="w-4 h-4 text-slate-400 hover:text-slate-600" />
                        </button>
                    )}
                </div>
                <div className="relative">
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="appearance-none px-4 py-2.5 pr-10 bg-white rounded-xl border border-slate-200 
            text-sm text-slate-700 font-medium cursor-pointer hover:border-primary-300 transition-colors outline-none"
                    >
                        <option value="All">All Status</option>
                        <option value="Active">Active</option>
                        <option value="On Leave">On Leave</option>
                        <option value="Inactive">Inactive</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
            </div>

            {/* Volunteers Grid */}
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filtered.map((volunteer, i) => (
                    <div
                        key={volunteer.id}
                        onClick={() => setSelectedVolunteer(volunteer)}
                        className="bg-white rounded-2xl border border-slate-100 p-5 cursor-pointer
            hover:shadow-lg hover:shadow-slate-100 transition-all duration-300 hover:-translate-y-0.5 
            hover:border-primary-100 group"
                        style={{ animationDelay: `${i * 0.05}s` }}
                    >
                        {/* Header */}
                        <div className="flex items-start gap-4 mb-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 
              rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform duration-300 
              shadow-lg shadow-primary-100/50">
                                <span className="text-sm font-bold text-white">{volunteer.avatar}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="text-sm font-bold text-slate-800 group-hover:text-primary-700 transition-colors">
                                    {volunteer.name}
                                </h3>
                                <p className="text-xs text-slate-500 mt-0.5">{volunteer.role}</p>
                            </div>
                            {statusBadge(volunteer.status)}
                        </div>

                        {/* Info */}
                        <div className="space-y-2 mb-4">
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                                {volunteer.location}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                                <Mail className="w-3.5 h-3.5 text-slate-400" />
                                {volunteer.email}
                            </div>
                        </div>

                        {/* Skills */}
                        <div className="flex flex-wrap gap-1.5 mb-4">
                            {volunteer.skills.map((skill, j) => (
                                <span key={j} className="px-2 py-0.5 bg-slate-50 text-slate-500 rounded-md text-[11px] font-medium 
                border border-slate-100">
                                    {skill}
                                </span>
                            ))}
                        </div>

                        {/* Stats */}
                        <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                <Clock className="w-3.5 h-3.5 text-primary-400" />
                                <span className="font-semibold text-slate-700">{volunteer.hoursLogged}</span> hrs
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                <CheckCircle2 className="w-3.5 h-3.5 text-accent-500" />
                                <span className="font-semibold text-slate-700">{volunteer.tasksCompleted}</span> tasks
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filtered.length === 0 && (
                <div className="text-center py-16">
                    <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Search className="w-8 h-8 text-slate-300" />
                    </div>
                    <p className="text-lg font-semibold text-slate-600 mb-1">No volunteers found</p>
                    <p className="text-sm text-slate-400">Try adjusting your search or filter criteria.</p>
                </div>
            )}

            {/* Volunteer Detail Modal */}
            {selectedVolunteer && (
                <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    onClick={() => setSelectedVolunteer(null)}>
                    <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-8 animate-fade-in-up"
                        onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-700 
                rounded-xl flex items-center justify-center shadow-lg shadow-primary-200">
                                    <span className="text-lg font-bold text-white">{selectedVolunteer.avatar}</span>
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-slate-800">{selectedVolunteer.name}</h2>
                                    <p className="text-sm text-slate-500">{selectedVolunteer.role}</p>
                                </div>
                            </div>
                            <button onClick={() => setSelectedVolunteer(null)}
                                className="p-2 rounded-lg hover:bg-slate-100 transition-colors">
                                <X className="w-5 h-5 text-slate-400" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-primary-50 rounded-xl p-4 text-center">
                                    <p className="text-2xl font-bold text-primary-700">{selectedVolunteer.hoursLogged}</p>
                                    <p className="text-xs text-primary-500 mt-1">Hours Logged</p>
                                </div>
                                <div className="bg-accent-50 rounded-xl p-4 text-center">
                                    <p className="text-2xl font-bold text-accent-600">{selectedVolunteer.tasksCompleted}</p>
                                    <p className="text-xs text-accent-500 mt-1">Tasks Completed</p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-sm text-slate-600">
                                    <Mail className="w-4 h-4 text-slate-400" /> {selectedVolunteer.email}
                                </div>
                                <div className="flex items-center gap-3 text-sm text-slate-600">
                                    <Phone className="w-4 h-4 text-slate-400" /> {selectedVolunteer.phone}
                                </div>
                                <div className="flex items-center gap-3 text-sm text-slate-600">
                                    <MapPin className="w-4 h-4 text-slate-400" /> {selectedVolunteer.location}
                                </div>
                            </div>

                            <div>
                                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Skills</p>
                                <div className="flex flex-wrap gap-2">
                                    {selectedVolunteer.skills.map((skill, j) => (
                                        <Badge key={j} variant="primary">{skill}</Badge>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

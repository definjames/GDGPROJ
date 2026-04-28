import {
    Users, Clock, CheckCircle2, AlertTriangle, TrendingUp,
    Globe, Sparkles, Activity, ArrowUpRight, UserPlus, ListChecks
} from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { StatCard, Badge } from '../components/UIComponents';
import { dashboardStats, monthlyActivity, needsByCategory, recentActivities, aiInsights } from '../data/mockData';

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white px-4 py-3 rounded-xl shadow-lg border border-slate-100">
            <p className="text-xs font-semibold text-slate-800 mb-1">{label}</p>
            {payload.map((item, i) => (
                <p key={i} className="text-xs text-slate-500">
                    <span className="font-medium" style={{ color: item.color }}>{item.name}:</span> {item.value}
                </p>
            ))}
        </div>
    );
};

export default function Dashboard() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
                    <p className="text-sm text-slate-500 mt-1">Welcome back! Here's your community overview.</p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1.5 px-3 py-1.5 bg-accent-50 text-accent-600 
          text-xs font-semibold rounded-full border border-accent-100">
                        <span className="w-1.5 h-1.5 bg-accent-500 rounded-full animate-pulse" />
                        AI Engine Online
                    </span>
                </div>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon={Users} label="Active Volunteers" value={dashboardStats.activeVolunteers} change="12%" color="primary" />
                <StatCard icon={Clock} label="Hours Logged" value={dashboardStats.totalHoursLogged.toLocaleString()} change="8%" color="accent" />
                <StatCard icon={CheckCircle2} label="Tasks Completed" value={dashboardStats.tasksCompleted} change="15%" color="warn" />
                <StatCard icon={AlertTriangle} label="Pending Tasks" value={dashboardStats.pendingTasks} change="3%" changeType="negative" color="danger" />
            </div>

            {/* Charts Row */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Activity Chart */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-base font-bold text-slate-800">Activity Overview</h3>
                            <p className="text-xs text-slate-500 mt-0.5">Volunteer engagement over time</p>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-slate-500">
                            <span className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 bg-primary-500 rounded-full" /> Volunteers
                            </span>
                            <span className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 bg-primary-200 rounded-full" /> Hours (÷10)
                            </span>
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={260}>
                        <AreaChart data={monthlyActivity}>
                            <defs>
                                <linearGradient id="colorVolunteers" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#2563eb" stopOpacity={0.15} />
                                    <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <Tooltip content={<CustomTooltip />} />
                            <Area type="monotone" dataKey="volunteers" stroke="#2563eb" strokeWidth={2.5} fill="url(#colorVolunteers)" name="Volunteers" />
                            <Area type="monotone" dataKey="tasks" stroke="#93c5fd" strokeWidth={2} fill="transparent" strokeDasharray="5 5" name="Tasks" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Needs Distribution */}
                <div className="bg-white rounded-2xl border border-slate-100 p-6">
                    <h3 className="text-base font-bold text-slate-800 mb-1">Needs Distribution</h3>
                    <p className="text-xs text-slate-500 mb-4">By category</p>
                    <ResponsiveContainer width="100%" height={180}>
                        <PieChart>
                            <Pie data={needsByCategory} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                                {needsByCategory.map((entry, i) => (
                                    <Cell key={i} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                        {needsByCategory.map((item, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: item.color }} />
                                <span className="text-[11px] text-slate-500 truncate">{item.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Row */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* AI Insights */}
                <div className="bg-white rounded-2xl border border-slate-100 p-6">
                    <div className="flex items-center gap-2 mb-5">
                        <Sparkles className="w-5 h-5 text-primary-600" />
                        <h3 className="text-base font-bold text-slate-800">AI Insights</h3>
                    </div>
                    <div className="space-y-3">
                        {aiInsights.map((insight) => {
                            const typeConfig = {
                                warning: { border: 'border-l-warn-400', bg: 'bg-warn-50', badge: 'warning' },
                                suggestion: { border: 'border-l-primary-400', bg: 'bg-primary-50', badge: 'primary' },
                                insight: { border: 'border-l-accent-400', bg: 'bg-accent-50', badge: 'success' },
                            };
                            const config = typeConfig[insight.type] || typeConfig.insight;
                            return (
                                <div key={insight.id} className={`p-4 rounded-xl border-l-4 ${config.border} ${config.bg}/30 
                hover:${config.bg}/60 transition-colors cursor-default`}>
                                    <div className="flex items-center justify-between mb-1.5">
                                        <h4 className="text-sm font-semibold text-slate-800">{insight.title}</h4>
                                        <Badge variant={config.badge}>{insight.confidence}%</Badge>
                                    </div>
                                    <p className="text-xs text-slate-500 leading-relaxed">{insight.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white rounded-2xl border border-slate-100 p-6">
                    <div className="flex items-center justify-between mb-5">
                        <h3 className="text-base font-bold text-slate-800">Recent Activity</h3>
                        <button className="text-xs text-primary-600 font-medium hover:text-primary-700 transition-colors">
                            View All
                        </button>
                    </div>
                    <div className="space-y-1">
                        {recentActivities.map((activity) => {
                            const iconMap = {
                                volunteer: { icon: UserPlus, color: 'bg-primary-50 text-primary-600' },
                                task: { icon: ListChecks, color: 'bg-accent-50 text-accent-600' },
                                analysis: { icon: Sparkles, color: 'bg-purple-50 text-purple-600' },
                                hours: { icon: Clock, color: 'bg-warn-50 text-warn-500' },
                            };
                            const { icon: Icon, color } = iconMap[activity.type] || iconMap.task;
                            return (
                                <div key={activity.id} className="flex items-start gap-3 p-3 rounded-xl 
                hover:bg-slate-50 transition-colors cursor-default">
                                    <div className={`w-8 h-8 rounded-lg ${color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                                        <Icon className="w-4 h-4" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm text-slate-700 font-medium">{activity.action}</p>
                                        <p className="text-xs text-slate-500 mt-0.5">{activity.user}</p>
                                        {activity.detail && (
                                            <p className="text-xs text-slate-400 mt-0.5 truncate">{activity.detail}</p>
                                        )}
                                    </div>
                                    <span className="text-[11px] text-slate-400 whitespace-nowrap flex-shrink-0">{activity.time}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}

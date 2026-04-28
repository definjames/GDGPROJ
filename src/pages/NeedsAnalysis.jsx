import { TrendingUp, TrendingDown, Minus, Users, AlertTriangle, Sparkles, ArrowUpRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import { Badge, ProgressBar } from '../components/UIComponents';
import { communityNeeds, needsByCategory } from '../data/mockData';

const radarData = communityNeeds.filter(n => n.status === 'Active').map(n => ({
    category: n.category.split(' ')[0],
    score: n.score,
    fullMark: 100,
}));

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

export default function NeedsAnalysis() {
    const trendIcon = { increasing: TrendingUp, decreasing: TrendingDown, stable: Minus };
    const trendColor = { increasing: 'text-danger-500', decreasing: 'text-accent-600', stable: 'text-slate-400' };
    const urgencyVariant = { Critical: 'critical', High: 'danger', Medium: 'warning', Low: 'default' };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Needs Analysis</h1>
                    <p className="text-sm text-slate-500 mt-1">AI-powered community needs assessment</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-primary-50 text-primary-600 rounded-full text-xs font-semibold border border-primary-100">
                    <Sparkles className="w-3.5 h-3.5" /> Last analyzed: 25 min ago
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Total Needs', value: communityNeeds.length, color: 'bg-primary-50 text-primary-600' },
                    { label: 'Critical', value: communityNeeds.filter(n => n.urgency === 'Critical').length, color: 'bg-danger-50 text-danger-500' },
                    { label: 'People Affected', value: communityNeeds.reduce((a, n) => a + n.affectedPeople, 0).toLocaleString(), color: 'bg-warn-50 text-warn-500' },
                    { label: 'Resolved', value: communityNeeds.filter(n => n.status === 'Resolved').length, color: 'bg-accent-50 text-accent-600' },
                ].map((card, i) => (
                    <div key={i} className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-lg hover:shadow-slate-100 transition-all duration-300">
                        <p className="text-sm text-slate-500 mb-2">{card.label}</p>
                        <p className="text-2xl font-bold text-slate-800">{card.value}</p>
                    </div>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl border border-slate-100 p-6">
                    <h3 className="text-base font-bold text-slate-800 mb-1">Urgency Scores by Category</h3>
                    <p className="text-xs text-slate-500 mb-6">Higher = more urgent</p>
                    <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={communityNeeds.filter(n => n.status === 'Active')} layout="vertical">
                            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis type="category" dataKey="category" width={100} tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar dataKey="score" fill="#2563eb" radius={[0, 6, 6, 0]} barSize={20} name="Score" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="bg-white rounded-2xl border border-slate-100 p-6">
                    <h3 className="text-base font-bold text-slate-800 mb-1">Needs Radar</h3>
                    <p className="text-xs text-slate-500 mb-6">Multi-dimensional analysis</p>
                    <ResponsiveContainer width="100%" height={280}>
                        <RadarChart data={radarData}>
                            <PolarGrid stroke="#e2e8f0" />
                            <PolarAngleAxis dataKey="category" tick={{ fontSize: 11, fill: '#64748b' }} />
                            <PolarRadiusAxis tick={{ fontSize: 10, fill: '#94a3b8' }} domain={[0, 100]} />
                            <Radar name="Score" dataKey="score" stroke="#2563eb" fill="#2563eb" fillOpacity={0.15} strokeWidth={2} />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Needs Table */}
            <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                    <h3 className="text-base font-bold text-slate-800">Community Needs Overview</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-slate-100">
                                {['Category', 'Urgency', 'Score', 'Affected', 'Trend', 'Status'].map(h => (
                                    <th key={h} className="text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {communityNeeds.map((need) => {
                                const TrendIcon = trendIcon[need.trend] || Minus;
                                return (
                                    <tr key={need.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <p className="text-sm font-semibold text-slate-800">{need.category}</p>
                                            <p className="text-xs text-slate-400 mt-0.5 max-w-xs truncate">{need.description}</p>
                                        </td>
                                        <td className="px-6 py-4"><Badge variant={urgencyVariant[need.urgency]}>{need.urgency}</Badge></td>
                                        <td className="px-6 py-4">
                                            <div className="w-20">
                                                <div className="flex items-center justify-between mb-1">
                                                    <span className="text-sm font-bold text-slate-700">{need.score}</span>
                                                </div>
                                                <ProgressBar progress={need.score} color={need.score > 80 ? 'danger' : need.score > 60 ? 'warn' : 'primary'} size="sm" />
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="flex items-center gap-1.5 text-sm text-slate-600">
                                                <Users className="w-3.5 h-3.5 text-slate-400" />{need.affectedPeople.toLocaleString()}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`flex items-center gap-1 text-xs font-medium ${trendColor[need.trend]}`}>
                                                <TrendIcon className="w-3.5 h-3.5" /> {need.trend}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <Badge variant={need.status === 'Active' ? 'primary' : 'success'}>{need.status}</Badge>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

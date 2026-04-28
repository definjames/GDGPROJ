import { Link } from 'react-router-dom';
import {
    Users, BarChart3, ClipboardList, Sparkles, ArrowRight,
    Heart, Shield, Zap, Globe, CheckCircle2, TrendingUp
} from 'lucide-react';
import { dashboardStats } from '../data/mockData';

const features = [
    { icon: Sparkles, title: 'AI-Powered Matching', description: 'Smart algorithms match volunteers with tasks based on skills, location, and availability for optimal community impact.', color: 'from-primary-500 to-primary-700' },
    { icon: BarChart3, title: 'Needs Analysis', description: 'Real-time community needs assessment powered by data analytics to identify and prioritize urgent requirements.', color: 'from-purple-500 to-purple-700' },
    { icon: Users, title: 'Volunteer Management', description: 'Comprehensive volunteer tracking with skills inventory, hours logging, and performance insights all in one place.', color: 'from-pink-500 to-pink-700' },
    { icon: ClipboardList, title: 'Smart Task Allocation', description: 'AI-optimized task scheduling that considers priority, resources, and volunteer capacity for maximum efficiency.', color: 'from-orange-500 to-orange-700' },
    { icon: Shield, title: 'Impact Tracking', description: 'Measure and visualize the real-world impact of volunteer efforts with comprehensive analytics dashboards.', color: 'from-emerald-500 to-emerald-700' },
    { icon: Globe, title: 'Community Insights', description: 'Deep-dive analytics into community trends, emerging needs, and resource utilization patterns.', color: 'from-cyan-500 to-cyan-700' },
];

const impactStats = [
    { value: '12,450+', label: 'Volunteer Hours', icon: TrendingUp },
    { value: '248', label: 'Active Volunteers', icon: Users },
    { value: '18', label: 'Communities Served', icon: Globe },
    { value: '156', label: 'Tasks Completed', icon: CheckCircle2 },
];

export default function Landing() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-6 overflow-hidden">
                {/* Background decorations */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-primary-100/40 to-primary-50/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-primary-50/30 to-transparent rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        {/* Tag */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-700 
            rounded-full text-sm font-medium mb-8 animate-fade-in-up border border-primary-100">
                            <Sparkles className="w-4 h-4" />
                            AI-Powered Community Platform
                        </div>

                        {/* Heading */}
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6 
            animate-fade-in-up stagger-1 tracking-tight">
                            Empower Communities
                            <span className="block bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
                                with Smart Volunteering
                            </span>
                        </h1>

                        {/* Subtitle */}
                        <p className="text-lg md:text-xl text-slate-500 leading-relaxed mb-10 
            animate-fade-in-up stagger-2 max-w-2xl mx-auto">
                            Harness the power of artificial intelligence to coordinate volunteers,
                            analyze community needs, and maximize social impact — all from one intuitive platform.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 
            animate-fade-in-up stagger-3">
                            <Link
                                to="/dashboard"
                                className="group flex items-center gap-2 px-8 py-3.5 bg-primary-600 text-white 
                font-semibold rounded-xl hover:bg-primary-700 transition-all duration-300 
                hover:shadow-xl hover:shadow-primary-200 text-sm"
                            >
                                Get Started
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <a
                                href="#features"
                                className="px-8 py-3.5 bg-white text-slate-700 font-semibold rounded-xl 
                border border-slate-200 hover:border-primary-300 hover:text-primary-600 
                transition-all duration-300 text-sm"
                            >
                                Explore Features
                            </a>
                        </div>
                    </div>

                    {/* Hero Cards floating */}
                    <div className="mt-20 relative max-w-4xl mx-auto animate-fade-in-up stagger-4">
                        <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-100 p-8 
            relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary-50 to-transparent rounded-bl-3xl" />
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
                                {impactStats.map((stat, i) => (
                                    <div key={i} className="text-center group">
                                        <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center 
                    mx-auto mb-3 group-hover:scale-110 group-hover:bg-primary-100 transition-all duration-300">
                                            <stat.icon className="w-6 h-6 text-primary-600" />
                                        </div>
                                        <p className="text-2xl md:text-3xl font-extrabold text-slate-800 mb-1">{stat.value}</p>
                                        <p className="text-sm text-slate-500">{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-24 px-6 bg-slate-50/50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-sm font-semibold text-primary-600 uppercase tracking-wider">Features</span>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mt-3 mb-4">
                            Everything You Need to Make a Difference
                        </h2>
                        <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                            A comprehensive suite of AI-powered tools designed to streamline volunteer coordination
                            and maximize community impact.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature, i) => (
                            <div
                                key={i}
                                className="group bg-white rounded-2xl border border-slate-100 p-7 
                hover:shadow-xl hover:shadow-slate-100 transition-all duration-300 
                hover:-translate-y-1 cursor-default"
                            >
                                <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl 
                flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 
                shadow-lg shadow-primary-100/30`}>
                                    <feature.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-800 mb-2">{feature.title}</h3>
                                <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* AI Insights Section */}
            <section id="insights" className="py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-sm font-semibold text-primary-600 uppercase tracking-wider">AI-Powered</span>
                            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mt-3 mb-6">
                                Intelligent Insights for Smarter Decisions
                            </h2>
                            <p className="text-lg text-slate-500 leading-relaxed mb-8">
                                Our AI engine continuously analyzes community data, volunteer patterns, and emerging needs
                                to provide actionable recommendations that amplify your impact.
                            </p>
                            <div className="space-y-4">
                                {[
                                    'Predictive need detection before crises escalate',
                                    'Automated volunteer-task matching optimization',
                                    'Real-time resource allocation recommendations',
                                    'Community sentiment analysis and trend forecasting',
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="w-6 h-6 bg-accent-100 rounded-full flex items-center justify-center flex-shrink-0">
                                            <CheckCircle2 className="w-4 h-4 text-accent-600" />
                                        </div>
                                        <span className="text-sm text-slate-600">{item}</span>
                                    </div>
                                ))}
                            </div>
                            <Link
                                to="/dashboard"
                                className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-primary-600 text-white 
                font-semibold rounded-xl hover:bg-primary-700 transition-all duration-300 
                hover:shadow-lg hover:shadow-primary-200 text-sm"
                            >
                                Start Exploring
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>

                        {/* AI Demo Card */}
                        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 text-white shadow-2xl">
                            <div className="flex items-center gap-2 mb-6">
                                <Sparkles className="w-5 h-5 text-primary-400" />
                                <span className="text-sm font-semibold text-primary-400">AI Analysis Engine</span>
                            </div>
                            <div className="space-y-4">
                                <div className="bg-white/5 backdrop-blur rounded-xl p-4 border border-white/10">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-2 h-2 bg-warn-400 rounded-full animate-pulse" />
                                        <span className="text-xs font-medium text-warn-400">Alert</span>
                                    </div>
                                    <p className="text-sm text-slate-300">Medical volunteers shortage detected — only 3 available for 12 upcoming slots.</p>
                                    <p className="text-xs text-slate-500 mt-2">Confidence: 94%</p>
                                </div>
                                <div className="bg-white/5 backdrop-blur rounded-xl p-4 border border-white/10">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
                                        <span className="text-xs font-medium text-primary-400">Suggestion</span>
                                    </div>
                                    <p className="text-sm text-slate-300">Shift weekend food drives to 10AM–2PM for 35% increased reach.</p>
                                    <p className="text-xs text-slate-500 mt-2">Confidence: 87%</p>
                                </div>
                                <div className="bg-white/5 backdrop-blur rounded-xl p-4 border border-white/10">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-2 h-2 bg-accent-400 rounded-full animate-pulse" />
                                        <span className="text-xs font-medium text-accent-400">Insight</span>
                                    </div>
                                    <p className="text-sm text-slate-300">Rising elder care demand in Westside district detected via social analysis.</p>
                                    <p className="text-xs text-slate-500 mt-2">Confidence: 78%</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Footer Section */}
            <section className="py-20 px-6 bg-gradient-to-br from-primary-600 to-primary-800 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
                </div>
                <div className="max-w-3xl mx-auto text-center relative z-10">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                        Ready to Transform Your Community?
                    </h2>
                    <p className="text-lg text-primary-100 mb-8">
                        Join hundreds of organizations already using CommunityAI to coordinate volunteers
                        and address community needs more effectively.
                    </p>
                    <Link
                        to="/dashboard"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-700 
            font-bold rounded-xl hover:bg-primary-50 transition-all duration-300 
            hover:shadow-xl text-sm"
                    >
                        Launch Dashboard
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 px-6 bg-slate-900">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-primary-600 rounded-lg flex items-center justify-center">
                            <Sparkles className="w-3.5 h-3.5 text-white" />
                        </div>
                        <span className="text-sm font-bold text-white">CommunityAI</span>
                    </div>
                    <p className="text-sm text-slate-500">
                        © 2026 CommunityAI. Built with <Heart className="w-3.5 h-3.5 inline text-danger-400" /> for communities everywhere.
                    </p>
                </div>
            </footer>
        </div>
    );
}

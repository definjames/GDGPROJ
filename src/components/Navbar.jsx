import { Link, useLocation } from 'react-router-dom';
import { Menu, Bell, Sparkles, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar({ onToggleSidebar }) {
    const location = useLocation();
    const isLanding = location.pathname === '/';
    const [showNotif, setShowNotif] = useState(false);

    if (isLanding) {
        return (
            <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-lg font-bold text-slate-800">CommunityAI</span>
                    </Link>
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#features" className="text-sm text-slate-500 hover:text-primary-600 transition-colors">Features</a>
                        <a href="#impact" className="text-sm text-slate-500 hover:text-primary-600 transition-colors">Impact</a>
                        <a href="#insights" className="text-sm text-slate-500 hover:text-primary-600 transition-colors">AI Insights</a>
                    </div>
                    <Link
                        to="/dashboard"
                        className="px-5 py-2 bg-primary-600 text-white text-sm font-medium rounded-xl 
            hover:bg-primary-700 transition-all duration-200 hover:shadow-lg hover:shadow-primary-200"
                    >
                        Open Dashboard
                    </Link>
                </div>
            </nav>
        );
    }

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 h-16 bg-white/80 backdrop-blur-xl border-b border-slate-200">
            <div className="h-full px-4 lg:px-6 flex items-center justify-between">
                {/* Left */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={onToggleSidebar}
                        className="p-2 rounded-lg hover:bg-slate-100 transition-colors lg:hidden"
                    >
                        <Menu className="w-5 h-5 text-slate-600" />
                    </button>
                    <Link to="/" className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-lg font-bold text-slate-800 hidden sm:inline">CommunityAI</span>
                    </Link>
                </div>

                {/* Right */}
                <div className="flex items-center gap-2">
                    {/* Notifications */}
                    <div className="relative">
                        <button
                            onClick={() => setShowNotif(!showNotif)}
                            className="relative p-2 rounded-lg hover:bg-slate-100 transition-colors"
                        >
                            <Bell className="w-5 h-5 text-slate-500" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger-500 rounded-full" />
                        </button>
                        {showNotif && (
                            <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 p-4 
              animate-fade-in-up z-50">
                                <div className="flex items-center justify-between mb-3">
                                    <h4 className="font-semibold text-sm text-slate-800">Notifications</h4>
                                    <button onClick={() => setShowNotif(false)}>
                                        <X className="w-4 h-4 text-slate-400" />
                                    </button>
                                </div>
                                <div className="space-y-3">
                                    {[
                                        { text: 'New volunteer Sarah joined the team', time: '5m ago' },
                                        { text: 'AI detected emerging need in Westside', time: '1h ago' },
                                        { text: 'Task "Food Drive" completed successfully', time: '2h ago' },
                                    ].map((n, i) => (
                                        <div key={i} className="flex gap-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
                                            <div className="w-2 h-2 mt-1.5 bg-primary-500 rounded-full flex-shrink-0" />
                                            <div>
                                                <p className="text-sm text-slate-700">{n.text}</p>
                                                <p className="text-xs text-slate-400 mt-0.5">{n.time}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Avatar */}
                    <div className="flex items-center gap-3 pl-2 ml-2 border-l border-slate-200">
                        <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 
            rounded-full flex items-center justify-center">
                            <span className="text-xs font-bold text-white">AD</span>
                        </div>
                        <div className="hidden sm:block">
                            <p className="text-sm font-medium text-slate-700">Admin</p>
                            <p className="text-[11px] text-slate-400">Coordinator</p>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}

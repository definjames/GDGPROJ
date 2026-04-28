import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, ClipboardList, BarChart3, Search, ChevronRight, Sparkles } from 'lucide-react';

const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/volunteers', label: 'Volunteers', icon: Users },
    { path: '/tasks', label: 'Tasks', icon: ClipboardList },
    { path: '/needs', label: 'Needs Analysis', icon: BarChart3 },
];

export default function Sidebar({ isOpen, onClose }) {
    const location = useLocation();

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
                    onClick={onClose}
                />
            )}

            <aside
                className={`fixed top-0 left-0 z-50 h-full w-64 bg-white border-r border-slate-200 
        flex flex-col transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:z-30 lg:top-16
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
            >
                {/* Logo area - mobile only */}
                <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-100 lg:hidden">
                    <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-lg font-bold text-slate-800">CommunityAI</span>
                </div>

                {/* Search */}
                <div className="px-4 py-4">
                    <div className="flex items-center gap-2 px-3 py-2.5 bg-slate-50 rounded-xl border border-slate-200 
          hover:border-primary-300 transition-colors group">
                        <Search className="w-4 h-4 text-slate-400 group-hover:text-primary-500 transition-colors" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="bg-transparent text-sm text-slate-600 placeholder:text-slate-400 
              outline-none w-full"
                        />
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-3 py-2 space-y-1">
                    <p className="px-3 pb-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                        Main Menu
                    </p>
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={onClose}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium 
                transition-all duration-200 group
                ${isActive
                                        ? 'bg-primary-50 text-primary-700 shadow-sm shadow-primary-100'
                                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                                    }`}
                            >
                                <Icon className={`w-[18px] h-[18px] transition-colors
                  ${isActive ? 'text-primary-600' : 'text-slate-400 group-hover:text-slate-600'}`}
                                />
                                <span>{item.label}</span>
                                {isActive && (
                                    <ChevronRight className="w-4 h-4 ml-auto text-primary-400" />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* AI Status Card */}
                <div className="mx-4 mb-4 p-4 bg-gradient-to-br from-primary-50 to-primary-100/50 
        rounded-xl border border-primary-100">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
                        <span className="text-xs font-semibold text-primary-700">AI Engine Active</span>
                    </div>
                    <p className="text-[11px] text-primary-600 leading-relaxed">
                        Analyzing community data and optimizing volunteer assignments in real-time.
                    </p>
                </div>
            </aside>
        </>
    );
}

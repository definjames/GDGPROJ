export function StatCard({ icon: Icon, label, value, change, changeType = 'positive', color = 'primary' }) {
    const colorMap = {
        primary: { bg: 'bg-primary-50', icon: 'text-primary-600', ring: 'ring-primary-100' },
        accent: { bg: 'bg-accent-50', icon: 'text-accent-600', ring: 'ring-accent-100' },
        warn: { bg: 'bg-warn-50', icon: 'text-warn-500', ring: 'ring-warn-100' },
        danger: { bg: 'bg-danger-50', icon: 'text-danger-500', ring: 'ring-danger-100' },
    };
    const c = colorMap[color] || colorMap.primary;

    return (
        <div className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-lg hover:shadow-slate-100 
    transition-all duration-300 hover:-translate-y-0.5 group">
            <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 ${c.bg} rounded-xl flex items-center justify-center ring-4 ${c.ring}
        group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-5 h-5 ${c.icon}`} />
                </div>
                {change && (
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full 
          ${changeType === 'positive' ? 'text-accent-600 bg-accent-50' : 'text-danger-500 bg-danger-50'}`}>
                        {changeType === 'positive' ? '↑' : '↓'} {change}
                    </span>
                )}
            </div>
            <p className="text-2xl font-bold text-slate-800 mb-1">{value}</p>
            <p className="text-sm text-slate-500">{label}</p>
        </div>
    );
}

export function Badge({ children, variant = 'default' }) {
    const variants = {
        default: 'bg-slate-100 text-slate-600',
        primary: 'bg-primary-50 text-primary-700',
        success: 'bg-accent-50 text-accent-600',
        warning: 'bg-warn-50 text-warn-500',
        danger: 'bg-danger-50 text-danger-500',
        critical: 'bg-danger-500 text-white',
    };

    return (
        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${variants[variant]}`}>
            {children}
        </span>
    );
}

export function ProgressBar({ progress, color = 'primary', size = 'md' }) {
    const colors = {
        primary: 'bg-primary-500',
        accent: 'bg-accent-500',
        warn: 'bg-warn-500',
        danger: 'bg-danger-500',
    };
    const sizes = { sm: 'h-1.5', md: 'h-2', lg: 'h-3' };

    return (
        <div className={`w-full bg-slate-100 rounded-full overflow-hidden ${sizes[size]}`}>
            <div
                className={`${colors[color]} ${sizes[size]} rounded-full transition-all duration-700 ease-out`}
                style={{ width: `${progress}%` }}
            />
        </div>
    );
}

export function EmptyState({ icon: Icon, title, description }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
                <Icon className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-700 mb-2">{title}</h3>
            <p className="text-sm text-slate-500 max-w-sm">{description}</p>
        </div>
    );
}

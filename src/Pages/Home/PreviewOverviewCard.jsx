import { TrendingUp, TrendingDown, Wallet, Target } from 'lucide-react';
import { XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';

const PreviewOverviewCard = ({ monthlyData, currentMonthStats, isDark, fmt, fmtAxis }) => {
    const statCards = [
        { label: 'Current Balance', value: fmt(currentMonthStats?.balance || 0), icon: <Wallet size={24} className="text-white" />, iconBg: 'bg-linear-to-br from-blue-600 to-cyan-600', valueClass: (currentMonthStats?.balance || 0) >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-500 dark:text-red-400' },
        { label: 'Month Income', value: fmt(currentMonthStats?.totalIncome || 0), icon: <TrendingUp size={24} className="text-white" />, iconBg: 'bg-linear-to-br from-green-600 to-teal-600', valueClass: 'text-green-600 dark:text-green-400' },
        { label: 'Month Expense', value: fmt(currentMonthStats?.totalExpense || 0), icon: <TrendingDown size={24} className="text-white" />, iconBg: 'bg-linear-to-br from-red-600 to-orange-600', valueClass: 'text-red-500 dark:text-red-400' },
        { label: 'Savings Rate', value: `${(currentMonthStats?.totalIncome || 0) > 0 ? Math.round(((currentMonthStats?.balance || 0) / (currentMonthStats?.totalIncome || 1)) * 100) : 0}%`, icon: <Target size={24} className="text-white" />, iconBg: 'bg-linear-to-br from-purple-600 to-pink-600', valueClass: 'text-purple-600 dark:text-purple-400' },
    ];

    return (
        <div className="card bg-base-200 dark:bg-base-200/50 border border-base-content/10 dark:border-base-content/20 shadow-sm p-4 sm:p-8 mb-6 sm:mb-8 rounded-2xl">
            <div className="mb-6 sm:mb-8">
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-base-content dark:text-base-content/90">Financial Overview</h3>
                <p className="text-xs sm:text-sm text-base-content/60 dark:text-base-content/50 mt-1 sm:mt-2">Last 3 Months - Income & Expense Trends</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="flex items-center justify-center">
                    {monthlyData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorIncomePrev" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} /><stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorExpensePrev" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} /><stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'} />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} stroke={isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)'} style={{ fontSize: '12px' }} />
                                <YAxis axisLine={false} tickLine={false} tickFormatter={fmtAxis} stroke={isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)'} style={{ fontSize: '12px' }} />
                                <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px', color: '#fff', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }} formatter={(value) => fmt(value)} />
                                <Legend wrapperStyle={{ paddingTop: '16px' }} />
                                <Area type="monotone" dataKey="income" stroke="#22c55e" strokeWidth={2} fill="url(#colorIncomePrev)" />
                                <Area type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={2} fill="url(#colorExpensePrev)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="flex items-center justify-center h-80 text-base-content/50"><p>No data available for last 3 months</p></div>
                    )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {statCards.map((card, i) => (
                        <div key={i} className="group relative bg-base-100 dark:bg-base-100/50 border border-base-content/10 dark:border-base-content/20 shadow-sm hover:shadow-lg transition-all duration-300 p-4 rounded-xl overflow-hidden">
                            <div className="absolute inset-0 bg-linear-to-br from-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="relative">
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${card.iconBg} shadow-lg mb-3`}>{card.icon}</div>
                                <p className="text-xs uppercase tracking-widest text-base-content/50 font-bold mb-1">{card.label}</p>
                                <p className={`text-xl font-bold ${card.valueClass}`}>{card.value}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PreviewOverviewCard;

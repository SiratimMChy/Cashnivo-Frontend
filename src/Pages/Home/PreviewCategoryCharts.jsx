import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';

const BAR_COLORS = ['#ef4444', '#f97316', '#eab308', '#84cc16', '#22c55e', '#06b6d4', '#0ea5e9', '#3b82f6', '#8b5cf6', '#ec4899'];

const PreviewCategoryCharts = ({ categoryExpenseData, stats, isDark, fmt, fmtAxis }) => {
    const categories = Object.keys(categoryExpenseData[0] || {}).filter(key => key !== 'month');
    const tooltipStyle = { backgroundColor: 'rgba(0,0,0,0.9)', border: 'none', borderRadius: '12px', color: '#fff', boxShadow: '0 8px 32px rgba(0,0,0,0.2)', padding: '12px 16px' };
    const summaryItems = [
        { icon: <Wallet size={20} className="text-white" />, bg: 'bg-linear-to-br from-blue-600 to-cyan-600', label: 'Total Transactions', value: stats.transactionCount, subtext: 'All recorded transactions' },
        { icon: <TrendingUp size={20} className="text-white" />, bg: 'bg-linear-to-br from-green-600 to-teal-600', label: 'Income Entries', value: stats.incomeCount, subtext: `Avg: ${fmt(stats.totalIncome / (stats.incomeCount || 1))}` },
        { icon: <TrendingDown size={20} className="text-white" />, bg: 'bg-linear-to-br from-red-600 to-orange-600', label: 'Expense Entries', value: stats.expenseCount, subtext: `Avg: ${fmt(stats.totalExpense / (stats.expenseCount || 1))}` },
    ];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-2 card bg-base-200 dark:bg-base-200/50 border border-base-content/10 dark:border-base-content/20 shadow-sm p-4 sm:p-8 rounded-2xl">
                <div className="mb-6 sm:mb-8">
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-base-content dark:text-base-content/90">Expense Breakdown by Category</h3>
                    <p className="text-xs sm:text-sm text-base-content/60 dark:text-base-content/50 mt-1 sm:mt-2">Last 3 months category trends</p>
                </div>
                {categories.length > 0 ? (
                    <>
                        <div className="hidden lg:block">
                            <ResponsiveContainer width="100%" height={450}>
                                <BarChart data={categoryExpenseData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
                                    <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'} />
                                    <XAxis dataKey="month" axisLine={false} tickLine={false} stroke={isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.5)'} style={{ fontSize: '13px', fontWeight: '500' }} />
                                    <YAxis axisLine={false} tickLine={false} tickFormatter={fmtAxis} stroke={isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.5)'} style={{ fontSize: '13px' }} />
                                    <Tooltip contentStyle={tooltipStyle} formatter={(value) => fmt(value)} labelStyle={{ color: '#fff', fontSize: '13px', fontWeight: '600' }} />
                                    <Legend wrapperStyle={{ paddingTop: '24px' }} />
                                    {categories.map((cat, idx) => <Bar key={cat} dataKey={cat} fill={BAR_COLORS[idx % BAR_COLORS.length]} radius={[8, 8, 0, 0]} isAnimationActive />)}
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="lg:hidden">
                            <ResponsiveContainer width="100%" height={450}>
                                <BarChart data={categoryExpenseData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }} layout="vertical">
                                    <CartesianGrid horizontal={false} strokeDasharray="3 3" stroke={isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'} />
                                    <XAxis type="number" axisLine={false} tickLine={false} tickFormatter={fmtAxis} stroke={isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.5)'} style={{ fontSize: '12px' }} />
                                    <YAxis dataKey="month" type="category" axisLine={false} tickLine={false} stroke={isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.5)'} style={{ fontSize: '12px' }} width={50} />
                                    <Tooltip contentStyle={tooltipStyle} formatter={(value) => fmt(value)} labelStyle={{ color: '#fff', fontSize: '12px', fontWeight: '600' }} />
                                    <Legend layout="horizontal" wrapperStyle={{ paddingTop: '24px', fontSize: '12px', width: '100%', display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '8px' }} />
                                    {categories.map((cat, idx) => <Bar key={cat} dataKey={cat} fill={BAR_COLORS[idx % BAR_COLORS.length]} radius={[0, 8, 8, 0]} isAnimationActive />)}
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </>
                ) : (
                    <div className="flex items-center justify-center h-80 text-base-content/50"><p>No expense data available for the last 3 months</p></div>
                )}
            </div>

            <div className="card bg-base-200 dark:bg-base-200/50 border border-base-content/10 dark:border-base-content/20 shadow-sm p-4 sm:p-8 rounded-2xl">
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-base-content dark:text-base-content/90 mb-4 sm:mb-6">Transaction Summary</h3>
                <div className="flex flex-col gap-6">
                    {summaryItems.map((item, idx) => (
                        <div key={idx} className="flex flex-col items-start pb-4 border-b border-base-content/10 last:border-b-0 last:pb-0">
                            <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center mb-3 shadow-lg`}>{item.icon}</div>
                            <p className="text-xs uppercase tracking-widest text-base-content/60 font-bold mb-1">{item.label}</p>
                            <p className="text-2xl font-bold text-base-content mb-1">{item.value}</p>
                            <p className="text-xs text-base-content/50">{item.subtext}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PreviewCategoryCharts;

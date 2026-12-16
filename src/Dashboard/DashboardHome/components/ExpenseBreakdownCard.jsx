import { useState, useMemo } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const ExpenseBreakdownCard = ({ transactions, categoryData, COLORS, fmt }) => {
    const [timeFilter, setTimeFilter] = useState('current');

    const filteredCategoryData = useMemo(() => {
        if (!transactions || transactions.length === 0) return categoryData;
        const now = new Date();
        const filtered = transactions.filter(t => {
            if (t.type !== 'expense') return false;
            const tDate = new Date(t.date);
            if (timeFilter === 'all') return true;
            if (timeFilter === 'current') return tDate.getMonth() === now.getMonth() && tDate.getFullYear() === now.getFullYear();
            if (timeFilter === 'last2') return tDate >= new Date(now.getFullYear(), now.getMonth() - 1, 1);
            return true;
        });
        const catMap = {};
        filtered.forEach(t => { catMap[t.category] = (catMap[t.category] || 0) + (parseFloat(t.amount) || 0); });
        return Object.entries(catMap).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
    }, [transactions, timeFilter, categoryData]);

    const totalExpense = filteredCategoryData.reduce((sum, cat) => sum + cat.value, 0);
    return (
        <div className="card bg-base-200 dark:bg-base-200/50 border border-base-content/10 dark:border-base-content/20 shadow-sm p-3.5 sm:p-6">
            <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4">
                <h3 className="font-bold text-base-content dark:text-base-content/90 text-sm sm:text-lg whitespace-nowrap">Expense Breakdown</h3>
                <div className="dropdown dropdown-end shrink-0">
                    <div tabIndex={0} role="button" className="text-base-content/60 text-[10px] sm:text-[11px] font-medium hover:text-base-content transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap">
                        {timeFilter === 'current' ? 'Current Month' : timeFilter === 'last2' ? 'Last 2 Months' : 'All Time'}
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    </div>
                    <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow-lg bg-base-100 dark:bg-base-200 border border-base-content/10 rounded-box w-36 mt-2 text-xs">
                        <li><a className={timeFilter === 'current' ? 'active font-semibold' : ''} onClick={() => { setTimeFilter('current'); document.activeElement.blur(); }}>Current Month</a></li>
                        <li><a className={timeFilter === 'last2' ? 'active font-semibold' : ''} onClick={() => { setTimeFilter('last2'); document.activeElement.blur(); }}>Last 2 Months</a></li>
                        <li><a className={timeFilter === 'all' ? 'active font-semibold' : ''} onClick={() => { setTimeFilter('all'); document.activeElement.blur(); }}>All Time</a></li>
                    </ul>
                </div>
            </div>

            {filteredCategoryData.length > 0 ? (
                <>
                    <div className="min-[376px]:hidden space-y-3">
                        <p className="text-xs text-base-content/60 font-medium">Total: <span className="font-bold text-base-content">{fmt(totalExpense)}</span></p>
                        {filteredCategoryData.map((cat, idx) => {
                            const pct = totalExpense > 0 ? Math.round((cat.value / totalExpense) * 100) : 0;
                            const color = COLORS[idx % COLORS.length];
                            return (
                                <div key={cat.name} className="space-y-1.5">
                                    <div className="flex items-center justify-between gap-2 text-xs">
                                        <span className="flex items-center gap-2 font-semibold text-base-content truncate"><span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: color }} /><span className="truncate">{cat.name}</span></span>
                                        <span className="font-bold text-base-content shrink-0 tabular-nums">{fmt(cat.value)} <span className="text-base-content/50 font-medium">({pct}%)</span></span>
                                    </div>
                                    <div className="w-full bg-base-300 rounded-full h-2 overflow-hidden"><div className="h-2 rounded-full transition-all duration-500" style={{ width: `${pct}%`, backgroundColor: color }} /></div>
                                </div>
                            );
                        })}
                    </div>
                    <div className="hidden min-[376px]:block space-y-4">
                        <div className="relative h-[220px]">
                            <ResponsiveContainer width="100%" height={220}>
                                <PieChart>
                                    <Pie data={filteredCategoryData} cx="50%" cy="50%" innerRadius={58} outerRadius={88} paddingAngle={2} dataKey="value" stroke="none" label={false}>
                                        {filteredCategoryData.map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                                    </Pie>
                                    <Tooltip formatter={(value) => fmt(value)} contentStyle={{ backgroundColor: 'rgba(0,0,0,0.85)', border: 'none', borderRadius: '8px', color: '#fff' }} />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                                <span className="text-[10px] uppercase tracking-wider text-base-content/50 font-semibold">Total</span>
                                <span className="text-sm font-extrabold text-base-content">{fmt(totalExpense)}</span>
                            </div>
                        </div>
                        <div className="space-y-2 text-xs">
                            {filteredCategoryData.map((cat, idx) => {
                                const pct = totalExpense > 0 ? Math.round((cat.value / totalExpense) * 100) : 0;
                                return (
                                    <div key={cat.name} className="flex items-center justify-between gap-2">
                                        <div className="flex items-center gap-2 min-w-0">
                                            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                                            <span className="font-semibold text-base-content dark:text-base-content/90 truncate">{cat.name}</span>
                                        </div>
                                        <span className="font-bold text-base-content shrink-0 tabular-nums">{fmt(cat.value)} <span className="text-base-content/50 font-medium">({pct}%)</span></span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </>
            ) : (
                <div className="h-64 flex items-center justify-center text-base-content/40">No expenses yet</div>
            )}
        </div>
    );
};

export default ExpenseBreakdownCard;

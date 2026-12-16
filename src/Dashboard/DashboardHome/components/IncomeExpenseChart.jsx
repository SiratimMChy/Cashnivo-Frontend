import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const IncomeExpenseChart = ({ monthlyData, isDark, fmt, fmtAxis }) => {
    const gridStroke = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
    const axisStroke = isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)';
    const tooltipStyle = { backgroundColor: 'rgba(0,0,0,0.85)', border: 'none', borderRadius: '8px', color: '#fff', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' };

    return (
        <>
            <div className="hidden md:block">
                <ResponsiveContainer width="100%" height={280}>
                    <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: -8, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} /><stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} /><stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={gridStroke} />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} stroke={axisStroke} style={{ fontSize: '12px' }} />
                        <YAxis width={52} axisLine={false} tickLine={false} tickFormatter={fmtAxis} stroke={axisStroke} style={{ fontSize: '12px' }} />
                        <Tooltip contentStyle={tooltipStyle} formatter={(value) => fmt(value)} />
                        <Legend wrapperStyle={{ paddingTop: '16px' }} />
                        <Area type="monotone" dataKey="income" stroke="#22c55e" strokeWidth={2} fill="url(#colorIncome)" />
                        <Area type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={2} fill="url(#colorExpense)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            <div className="md:hidden">
                <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={monthlyData} margin={{ top: 10, right: 6, left: -14, bottom: 0 }}>
                        <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={gridStroke} />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} stroke={axisStroke} style={{ fontSize: '10px' }} />
                        <YAxis width={46} axisLine={false} tickLine={false} tickFormatter={fmtAxis} stroke={axisStroke} style={{ fontSize: '10px' }} />
                        <Tooltip contentStyle={tooltipStyle} formatter={(value) => fmt(value)} />
                        <Legend wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }} />
                        <Bar dataKey="income" name="Income" fill="#22c55e" radius={[5, 5, 0, 0]} />
                        <Bar dataKey="expense" name="Expense" fill="#ef4444" radius={[5, 5, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </>
    );
};

export default IncomeExpenseChart;

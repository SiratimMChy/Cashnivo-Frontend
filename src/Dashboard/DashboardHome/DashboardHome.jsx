import { useContext, useEffect, useState, useMemo } from "react";
import { AuthContext } from "../../Provider/AuthProvider";
import axios from "axios";
import axiosInstance from "../../api/axiosInstance";
import { toast } from "react-toastify";
import { Calendar, Sparkles, ThumbsUp, TrendingUp } from "lucide-react";
import FinancialSummary from "./components/FinancialSummary";
import FinancialHealthCard from "./components/FinancialHealthCard";
import InsightsActions from "./components/InsightsActions";
import RecentTransactions from "./components/RecentTransactions";
import { computeDashboardData } from "./components/computeDashboardData";

const TIME_RANGES = [
    { value: '1m', label: 'This Month' },
    { value: '2m', label: 'Last 2 Months' },
    { value: '4m', label: 'Last 4 Months' },
    { value: '6m', label: 'Last 6 Months' },
    { value: '12m', label: 'Last 1 Year' },
    { value: 'all', label: 'All Time' },
];

const getSavingsMessage = (rate) => {
    const iconBox = "w-7 h-7 rounded-lg bg-linear-to-br from-blue-600 to-cyan-600 text-white flex items-center justify-center shrink-0";
    if (rate >= 20) return <span className="flex items-center gap-2.5"><span className={iconBox}><Sparkles size={14} /></span><span>Great savings rate!</span></span>;
    if (rate >= 10) return <span className="flex items-center gap-2.5"><span className={iconBox}><ThumbsUp size={14} /></span><span>Good progress!</span></span>;
    return <span className="flex items-center gap-2.5"><span className={iconBox}><TrendingUp size={14} /></span><span>Keep improving</span></span>;
};

const DashboardHome = () => {
    const { user, fmt, fmtCompact } = useContext(AuthContext);
    const [allTransactions, setAllTransactions] = useState([]);
    const [timeRange, setTimeRange] = useState('4m');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user?.email) return;
        const controller = new AbortController();
        axiosInstance.get(`/transactions?email=${user.email}`, { signal: controller.signal })
            .then(res => setAllTransactions(Array.isArray(res.data) ? res.data : []))
            .catch(err => { if (!axios.isCancel(err)) toast.error('Unable to sync financial data from server.'); })
            .finally(() => setLoading(false));
        return () => controller.abort();
    }, [user?.email]);

    const computed = useMemo(() => computeDashboardData(allTransactions, timeRange), [allTransactions, timeRange]);
    const rangeLabel = TIME_RANGES.find(r => r.value === timeRange)?.label || 'Last 4 Months';
    const insights = {
        topCategory: computed.topCategory,
        topCategoryAmount: computed.topCategoryAmount,
        avgDailyExpense: computed.avgDailyExpense,
        savingsMessage: getSavingsMessage(computed.savingsRate),
    };
    const fmtDate = d => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    if (loading) return (
        <div className="min-h-screen bg-base-100 px-3 py-6 sm:px-6 lg:px-10">
            <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6 animate-pulse">
                <div className="h-10 bg-base-200 rounded w-1/3"></div>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 sm:gap-4">
                    {[...Array(4)].map((_, i) => <div key={i} className="card bg-base-200 border border-base-content/10 p-5 h-32"></div>)}
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <div className="lg:col-span-2 card bg-base-200 border border-base-content/10 p-6 h-80"></div>
                    <div className="card bg-base-200 border border-base-content/10 p-6 h-80"></div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-base-100 px-3 py-6 sm:px-6 lg:px-10">
            <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                        <p className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.25em] font-extrabold bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Cashnivo</p>
                        <h1 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-base-content mt-1">Dashboard</h1>
                        <p className="mt-1.5 text-xs sm:text-base text-base-content/60">
                            Welcome back, <span className="font-semibold text-base-content">{user?.displayName || 'User'}</span>!
                        </p>
                    </div>
                    <div className="flex items-center gap-2 bg-base-200 border border-base-content/10 rounded-xl px-3 py-2 self-start sm:self-auto">
                        <Calendar size={15} className="text-blue-600 shrink-0" />
                        <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)} className="bg-transparent text-xs sm:text-sm font-semibold text-base-content focus:outline-none cursor-pointer" aria-label="Dashboard time range">
                            {TIME_RANGES.map(r => <option key={r.value} value={r.value} className="bg-base-100 text-base-content">{r.label}</option>)}
                        </select>
                    </div>
                </div>
                <FinancialSummary stats={computed.stats} monthlyData={computed.monthlyData} categoryData={computed.categoryData} fmt={fmt} transactions={computed.filteredTransactions} rangeLabel={rangeLabel} />
                <FinancialHealthCard healthData={computed.healthData} />
                <InsightsActions insights={insights} monthlyData={computed.monthlyData} fmt={fmt} />
                <RecentTransactions transactions={computed.filteredTransactions} fmt={fmt} fmtCompact={fmtCompact} fmtDate={fmtDate} />
            </div>
        </div>
    );
};

export default DashboardHome;

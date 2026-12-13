import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Provider/AuthProvider";
import axios from "axios";
import axiosInstance from "../../api/axiosInstance";
import { toast } from "react-toastify";
import FinancialSummary from "./components/FinancialSummary";
import InsightsActions from "./components/InsightsActions";
import RecentTransactions from "./components/RecentTransactions";
import { computeDashboardData } from "./components/computeDashboardData";
import { FaStar, FaThumbsUp, FaChartLine } from "react-icons/fa";

const getSavingsMessage = (rate) => {
    if (rate >= 20) return <span className="flex items-center gap-1 text-yellow-500"><FaStar /> <span className="text-base-content dark:text-base-content/90">Great savings rate!</span></span>;
    if (rate >= 10) return <span className="flex items-center gap-1 text-blue-500"><FaThumbsUp /> <span className="text-base-content dark:text-base-content/90">Good progress</span></span>;
    return <span className="flex items-center gap-1 text-green-500"><FaChartLine /> <span className="text-base-content dark:text-base-content/90">Keep improving</span></span>;
};

const DashboardHome = () => {
    const { user, fmt, fmtCompact } = useContext(AuthContext);
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({ totalIncome: 0, totalExpense: 0, balance: 0, transactionCount: 0, incomeCount: 0, expenseCount: 0 });
    const [monthlyData, setMonthlyData] = useState([]);
    const [categoryData, setCategoryData] = useState([]);
    const [insights, setInsights] = useState({ topCategory: '', topCategoryAmount: 0, avgDailyExpense: 0, savingsMessage: '' });

    useEffect(() => {
        if (!user?.email) return;
        const controller = new AbortController();

        axiosInstance.get(`/transactions?email=${user.email}`, { signal: controller.signal })
            .then(res => {
                const data = Array.isArray(res.data) ? res.data : [];
                const computed = computeDashboardData(data);
                setStats(computed.stats);
                setTransactions(data);
                setMonthlyData(computed.monthlyData);
                setCategoryData(computed.categoryData);
                setInsights({
                    topCategory: computed.topCategory,
                    topCategoryAmount: computed.topCategoryAmount,
                    avgDailyExpense: computed.avgDailyExpense,
                    savingsMessage: getSavingsMessage(computed.savingsRate),
                });
            })
            .catch(err => {
                if (!axios.isCancel(err)) toast.error('Unable to sync financial data from server.');
            })
            .finally(() => setLoading(false));

        return () => controller.abort();
    }, [user?.email]);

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
                <div>
                    <p className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.25em] font-extrabold bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Cashnivo</p>
                    <h1 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-base-content mt-1">Dashboard</h1>
                    <p className="mt-1.5 text-xs sm:text-base text-base-content/60">
                        Welcome back, <span className="font-semibold text-base-content">{user?.displayName || 'User'}</span>!
                    </p>
                </div>
                <FinancialSummary stats={stats} monthlyData={monthlyData} categoryData={categoryData} fmt={fmt} transactions={transactions} />
                <InsightsActions insights={insights} monthlyData={monthlyData} fmt={fmt} />
                <RecentTransactions transactions={transactions} fmt={fmt} fmtCompact={fmtCompact} fmtDate={fmtDate} />
            </div>
        </div>
    );
};

export default DashboardHome;

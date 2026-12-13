import { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../../Provider/AuthProvider';
import axiosInstance from '../../api/axiosInstance';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { computePreviewData } from './previewUtils';
import PreviewOverviewCard from './PreviewOverviewCard';
import PreviewCategoryCharts from './PreviewCategoryCharts';

const DashboardPreview = () => {
    const { user, fmt, fmtCompact } = useContext(AuthContext);
    const [stats, setStats] = useState(null);
    const [currentMonthStats, setCurrentMonthStats] = useState(null);
    const [monthlyData, setMonthlyData] = useState([]);
    const [categoryExpenseData, setCategoryExpenseData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const checkTheme = () => setIsDark(document.documentElement.getAttribute('data-theme') === 'dark');
        checkTheme();
        const observer = new MutationObserver(checkTheme);
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!user?.email) return;
        axiosInstance.get(`/transactions?email=${encodeURIComponent(user.email)}`)
            .then(res => {
                const data = Array.isArray(res.data) ? res.data : [];
                const computed = computePreviewData(data);
                setStats(computed.stats);
                setCurrentMonthStats(computed.currentMonthStats);
                setMonthlyData(computed.monthlyData);
                setCategoryExpenseData(computed.categoryExpenseData);
            })
            .catch(() => {})
            .finally(() => setLoading(false));
    }, [user?.email]);

    if (!user) return null;

    if (loading) return (
        <section className="relative bg-base-100 px-4 py-10 sm:py-24 lg:px-10 overflow-hidden">
            <div className="relative max-w-7xl mx-auto">
                <div className="text-center mb-8 sm:mb-16">
                    <p className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.25em] text-blue-600 font-bold">Dashboard Preview</p>
                    <h2 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-base-content mt-2 sm:mt-4">Financial Snapshot</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse mb-8">
                    {[...Array(4)].map((_, i) => <div key={i} className="card bg-base-200 p-6 h-40 rounded-2xl"></div>)}
                </div>
                <div className="card bg-base-200 p-6 h-96 animate-pulse rounded-2xl"></div>
            </div>
        </section>
    );

    if (!stats) return null;

    return (
        <section className="relative bg-base-100 px-4 py-10 sm:py-24 lg:px-10 overflow-hidden">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-blue-600/5 blur-3xl" />
                <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-cyan-600/5 blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto">
                <div className="text-center mb-8 sm:mb-16">
                    <p className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.25em] text-blue-600 font-bold">Dashboard Preview</p>
                    <h2 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-base-content mt-2 sm:mt-4">Financial Snapshot</h2>
                    <p className="mt-2 sm:mt-4 text-xs sm:text-base text-base-content/60 max-w-2xl mx-auto">Real-time overview of your finances</p>
                </div>

                <PreviewOverviewCard monthlyData={monthlyData} currentMonthStats={currentMonthStats} isDark={isDark} fmt={fmt} fmtAxis={fmtCompact} />
                {monthlyData.length > 0 && categoryExpenseData.length > 0 && (
                    <PreviewCategoryCharts categoryExpenseData={categoryExpenseData} stats={stats} isDark={isDark} fmt={fmt} fmtAxis={fmtCompact} />
                )}

                <div className="text-center">
                    <Link to="/dashboard/dashboardhome" className="btn bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 px-8 py-3 h-auto">
                        <span>View Full Dashboard</span>
                        <ArrowUpRight size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default DashboardPreview;

import { Link } from 'react-router';
import { ArrowRight, Users, ArrowLeftRight, Tags, LayoutDashboard } from 'lucide-react';
import { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../../Provider/AuthProvider';
import axiosInstance from '../../api/axiosInstance';

const formatNum = n =>
    new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(n) + '+';

const STAT_META = [
    { key: 'users', label: 'Active Users', icon: Users, iconStyle: 'bg-linear-to-br from-blue-600 to-cyan-500 text-white shadow-xs' },
    { key: 'transactions', label: 'Transactions', icon: ArrowLeftRight, iconStyle: 'bg-linear-to-br from-emerald-500 to-teal-600 text-white shadow-xs' },
    { key: 'categories', label: 'Categories', icon: Tags, iconStyle: 'bg-linear-to-br from-cyan-500 to-blue-600 text-white shadow-xs' },
];

const Hero = () => {
    const { user } = useContext(AuthContext);
    const [loadingStats, setLoadingStats] = useState(true);
    const [counts, setCounts] = useState({ users: '—', transactions: '—', categories: '—' });

    useEffect(() => {
        axiosInstance.get('/stats')
            .then(res => {
                const { users, transactions, categories } = res.data;
                setCounts({
                    users: formatNum(users),
                    transactions: formatNum(transactions),
                    categories: formatNum(categories),
                });
            })
            .catch(() => {})
            .finally(() => setLoadingStats(false));
    }, []);
    return (
        <section className="relative overflow-hidden bg-base-100 min-h-0 sm:min-h-screen flex flex-col justify-center px-3.5 py-8 sm:py-16 lg:px-10">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -top-32 -right-32 w-125 h-125 rounded-full bg-blue-600/10 dark:bg-blue-400/10 blur-3xl" />
                <div className="absolute -bottom-32 -left-32 w-100 h-100 rounded-full bg-cyan-600/10 dark:bg-cyan-400/10 blur-3xl" />
            </div>

            <div className="relative max-w-5xl mx-auto w-full">
                <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
                    <p className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.25em] text-blue-600 font-bold mb-2.5 sm:mb-4">
                        Smart Finance Tracking
                    </p>
                    <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-base-content leading-tight tracking-tight">
                        Everything You Need to Manage Your Money,{' '}
                        <span className="bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                            All in One Place.
                        </span>
                    </h1>
                    <p className="mt-3 sm:mt-5 text-xs sm:text-base lg:text-lg text-base-content/70 leading-relaxed max-w-2xl mx-auto">
                        Cashnivo gives you a clean, reliable platform to record spending, manage budgets, and analyze cash flow so you can make smarter decisions with confidence.
                    </p>
                </div>
                <div className="flex flex-row items-center justify-center gap-2 sm:gap-4 max-w-md sm:max-w-none mx-auto mb-7 sm:mb-14">
                    <Link
                        to={user ? '/about-us' : '/register'}
                        className="inline-flex items-center justify-center gap-1 sm:gap-1.5 flex-1 sm:flex-initial sm:w-52 h-10 sm:h-11 px-2.5 sm:px-4 rounded-lg bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 text-xs sm:text-base whitespace-nowrap"
                    >
                        {user ? 'Learn More' : 'Get Started'}
                        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    </Link>
                    <Link
                        to="/dashboard/dashboardhome"
                        className="inline-flex items-center justify-center gap-1.5 sm:gap-2 flex-1 sm:flex-initial sm:w-52 h-10 sm:h-11 px-2.5 sm:px-4 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-700/60 text-white font-semibold shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 text-xs sm:text-base whitespace-nowrap"
                    >
                        <LayoutDashboard className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white shrink-0" />
                        Explore Dashboard
                    </Link>
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-5 max-w-4xl mx-auto">
                    {STAT_META.map(({ key, label, icon: Icon, iconStyle }) => (
                        <div
                            key={key}
                            className="group h-full bg-base-100/75 dark:bg-base-200/45 backdrop-blur-xl rounded-2xl border border-base-content/15 hover:border-blue-500/40 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 px-1.5 py-3 sm:px-6 sm:py-5 flex flex-col sm:flex-row items-center sm:justify-start gap-2 sm:gap-4 text-center sm:text-left"
                        >
                            <div className={`w-8 h-8 sm:w-12 sm:h-12 rounded-xl ${iconStyle} flex items-center justify-center shrink-0`}>
                                <Icon className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.2} />
                            </div>
                            <div className="min-w-0">
                                {loadingStats
                                    ? <div className="h-5 sm:h-7 w-12 sm:w-18 mx-auto sm:mx-0 rounded bg-base-300 animate-pulse" />
                                    : <p className="text-sm sm:text-2xl font-extrabold text-base-content tracking-tight tabular-nums leading-none">{counts[key]}</p>}
                                <p className="text-[10px] sm:text-xs text-base-content/65 font-semibold mt-1 sm:mt-1.5 tracking-wide leading-tight">
                                    {label}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Hero;

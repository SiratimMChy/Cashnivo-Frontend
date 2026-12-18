import { Link } from 'react-router';
import { ArrowRight, Users, ArrowLeftRight, Tags } from 'lucide-react';
import { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../../Provider/AuthProvider';
import axiosInstance from '../../api/axiosInstance';

const formatNum = n =>
    new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(n) + '+';

const Hero = () => {
    const { user } = useContext(AuthContext);
    const [loadingStats, setLoadingStats] = useState(true);
    const [stats, setStats] = useState([
        { label: 'Active Users', value: '—', icon: Users, iconBg: 'bg-linear-to-br from-blue-600 to-cyan-600' },
        { label: 'Transactions Logged', value: '—', icon: ArrowLeftRight, iconBg: 'bg-linear-to-br from-green-600 to-teal-600' },
        { label: 'Custom Categories', value: '—', icon: Tags, iconBg: 'bg-linear-to-br from-blue-600 to-cyan-600' },
    ]);

    useEffect(() => {
        axiosInstance.get('/stats')
            .then(res => {
                const { users, transactions, categories } = res.data;
                setStats([
                    { label: 'Active Users', value: formatNum(users), icon: Users, iconBg: 'bg-linear-to-br from-blue-600 to-cyan-600' },
                    { label: 'Transactions Logged', value: formatNum(transactions), icon: ArrowLeftRight, iconBg: 'bg-linear-to-br from-green-600 to-teal-600' },
                    { label: 'Custom Categories', value: formatNum(categories), icon: Tags, iconBg: 'bg-linear-to-br from-blue-600 to-cyan-600' },
                ]);
            })
            .catch(() => {})
            .finally(() => setLoadingStats(false));
    }, []);
    return (
        <section className="relative overflow-hidden bg-base-100 min-h-0 sm:min-h-screen flex flex-col justify-center px-4 py-8 sm:py-20 lg:px-10">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -top-32 -right-32 w-125 h-125 rounded-full bg-blue-600/10 dark:bg-blue-400/10 blur-3xl" />
                <div className="absolute -bottom-32 -left-32 w-100 h-100 rounded-full bg-cyan-600/10 dark:bg-cyan-400/10 blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-75 rounded-full bg-purple-600/10 dark:bg-purple-400/10 blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto w-full">
                <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-6">
                    <p className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.25em] text-blue-600 font-bold mb-3 sm:mb-4">
                        Smart Finance Tracking
                    </p>
                    <h1 className="text-2xl sm:text-4xl lg:text-6xl font-extrabold text-base-content leading-tight tracking-tight">
                        Streamline Your{' '}
                        <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                            Financial Workflow
                        </span>
                    </h1>
                    <p className="mt-3 sm:mt-5 text-xs sm:text-base lg:text-lg text-base-content/70 leading-relaxed max-w-2xl mx-auto">
                        Cashnivo gives you a clean, reliable platform to record spending, manage budgets, and analyze cash flow so you can make smarter decisions with confidence.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-14">
                    <Link
                        to={user ? "/about-us" : "/register"}
                        className="btn bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold border-none shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 px-6 sm:px-8 text-sm sm:text-base"
                    >
                        {user ? "Learn More" : "Get Started"}
                        <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                    <Link
                        to="/dashboard/dashboardhome"
                        className="btn btn-outline border-2 border-blue-600 text-blue-600 hover:bg-blue-600/10 hover:border-blue-700 font-semibold transition-all duration-300 px-6 sm:px-8 text-sm sm:text-base"
                    >
                        Explore Dashboard
                    </Link>
                </div>

                <div className="flex flex-row justify-center gap-2 sm:gap-4 mb-6 sm:mb-16 px-1 sm:px-0">
                    {stats.map((stat, i) => {
                        const Icon = stat.icon;
                        return (
                            <div
                                key={i}
                                className="flex-1 sm:flex-initial sm:w-64 bg-base-200/60 dark:bg-base-200/40 backdrop-blur-md rounded-xl border border-base-content/10 hover:border-blue-500/30 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 px-2 py-3 sm:px-6 sm:py-5 text-center"
                            >
                                <div className={`hidden sm:flex w-10 h-10 rounded-xl ${stat.iconBg} text-white shadow-sm items-center justify-center mx-auto mb-3`}>
                                    <Icon size={18} />
                                </div>
                                {loadingStats
                                    ? <div className="h-6 sm:h-8 w-12 sm:w-16 mx-auto rounded bg-base-300 animate-pulse" />
                                    : <p className="text-base sm:text-2xl font-extrabold bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">{stat.value}</p>}
                                <p className="text-[9px] sm:text-xs text-base-content/60 font-semibold mt-1 uppercase tracking-tight sm:tracking-widest leading-tight">
                                    {stat.label}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Hero;
import { ShieldCheck, TrendingDown, TrendingUp, Activity } from 'lucide-react';

const FinancialHealthCard = ({ healthData }) => {
    const { score, savingsRate, isPositiveCashFlow, monthDiffPercent, hasData } = healthData;

    let statusLabel = 'No Data Yet';
    let badgeColor = 'bg-base-300 text-base-content/60';
    let barColor = 'bg-base-300';

    if (hasData) {
        if (score >= 80) { statusLabel = 'Excellent'; badgeColor = 'bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400'; barColor = 'bg-linear-to-r from-green-500 to-emerald-500'; }
        else if (score >= 60) { statusLabel = 'Healthy'; badgeColor = 'bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400'; barColor = 'bg-linear-to-r from-blue-600 to-cyan-600'; }
        else if (score >= 40) { statusLabel = 'Fair'; badgeColor = 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400'; barColor = 'bg-amber-500'; }
        else { statusLabel = 'Needs Focus'; badgeColor = 'bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400'; barColor = 'bg-red-500'; }
    }

    let trendText = 'First active month';
    if (monthDiffPercent !== null) {
        trendText = monthDiffPercent <= 0 ? `${Math.abs(monthDiffPercent)}% less vs last month` : `${monthDiffPercent}% more vs last month`;
    }

    return (
        <div className="card bg-base-200 dark:bg-base-200/50 border border-base-content/10 dark:border-base-content/20 shadow-sm p-3.5 sm:p-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-5">
                <div className="flex-1 space-y-2.5 sm:space-y-3 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-linear-to-br from-blue-600 to-cyan-600 flex items-center justify-center shrink-0">
                                <ShieldCheck size={17} className="text-white sm:w-5 sm:h-5" />
                            </div>
                            <div className="min-w-0">
                                <h3 className="font-bold text-base-content text-sm sm:text-lg leading-tight truncate">Financial Health</h3>
                                <span className={`inline-block mt-1 text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-full ${badgeColor}`}>{statusLabel}</span>
                            </div>
                        </div>
                        <div className="text-right shrink-0 whitespace-nowrap">
                            <span className="text-xl sm:text-3xl font-extrabold text-base-content">{score}</span>
                            <span className="text-[11px] sm:text-sm font-semibold text-base-content/50"> / 100</span>
                        </div>
                    </div>

                    <p className="text-[11px] sm:text-xs text-base-content/60 leading-relaxed">
                        {hasData ? 'Based on your savings rate, cash flow, and monthly spending trend.' : 'Add transactions to unlock your financial health score.'}
                    </p>

                    <div className="w-full bg-base-300 rounded-full h-2 sm:h-2.5 overflow-hidden">
                        <div className={`h-2 sm:h-2.5 rounded-full transition-all duration-500 ${barColor}`} style={{ width: `${score}%` }} />
                    </div>
                </div>

                <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5 lg:w-auto w-full shrink-0">
                    <div className="bg-base-100 dark:bg-base-100/50 rounded-xl px-3 py-2 sm:px-3.5 sm:py-2.5 border border-base-content/5">
                        <p className="text-[10px] uppercase tracking-wider text-base-content/50 font-semibold">Savings Rate</p>
                        <p className="text-xs sm:text-sm font-bold text-base-content mt-0.5">{savingsRate}%</p>
                    </div>
                    <div className="bg-base-100 dark:bg-base-100/50 rounded-xl px-3 py-2 sm:px-3.5 sm:py-2.5 border border-base-content/5">
                        <p className="text-[10px] uppercase tracking-wider text-base-content/50 font-semibold">Cash Flow</p>
                        <p className={`text-xs sm:text-sm font-bold mt-0.5 flex items-center gap-1 ${isPositiveCashFlow ? 'text-green-600 dark:text-green-400' : 'text-red-500'}`}>
                            <Activity size={13} className="shrink-0" />
                            <span>{isPositiveCashFlow ? 'Positive' : 'Deficit'}</span>
                        </p>
                    </div>
                    <div className="min-[360px]:col-span-2 sm:col-span-1 bg-base-100 dark:bg-base-100/50 rounded-xl px-3 py-2 sm:px-3.5 sm:py-2.5 border border-base-content/5">
                        <p className="text-[10px] uppercase tracking-wider text-base-content/50 font-semibold">Monthly Trend</p>
                        <p className="text-xs sm:text-sm font-bold text-base-content mt-0.5 flex items-center gap-1">
                            {monthDiffPercent !== null && monthDiffPercent <= 0 ? <TrendingDown size={13} className="text-green-500 shrink-0" /> : <TrendingUp size={13} className="text-blue-500 shrink-0" />}
                            <span className="truncate">{trendText}</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FinancialHealthCard;

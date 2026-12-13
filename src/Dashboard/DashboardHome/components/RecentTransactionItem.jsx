import { TrendingUp, TrendingDown } from "lucide-react";

const RecentTransactionItem = ({ t, fmt, fmtCompact, fmtDate, isMobile = false }) => {
    const isIncome = t.type === 'income';
    const iconBg = isIncome ? 'bg-green-100 dark:bg-green-500/20' : 'bg-red-100 dark:bg-red-500/20';
    const badgeCls = isIncome
        ? 'bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400'
        : 'bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400';
    const amountCls = isIncome ? 'text-green-600 dark:text-green-400' : 'text-red-500 dark:text-red-400';

    if (isMobile) {
        return (
            <div className="flex items-center gap-3 bg-base-100 dark:bg-base-100/50 hover:bg-base-300/30 dark:hover:bg-base-300/20 border border-base-content/5 dark:border-base-content/10 rounded-xl px-3 py-3 transition-all duration-200">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${iconBg}`}>
                    {isIncome ? <TrendingUp size={16} className="text-green-600 dark:text-green-400" /> : <TrendingDown size={16} className="text-red-500 dark:text-red-400" />}
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-base-content dark:text-base-content/90 truncate">{t.description || t.category}</p>
                    <p className="text-[11px] text-base-content/50 mt-0.5 truncate">{t.category} • {fmtDate(t.date)}</p>
                </div>
                <div className="text-right shrink-0">
                    <p className={`text-[13px] font-bold tabular-nums ${amountCls}`}>
                        {isIncome ? '+' : '-'}{fmtCompact(t.amount)}
                    </p>
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full mt-1 inline-block ${badgeCls}`}>{t.type}</span>
                </div>
            </div>
        );
    }

    return (
        <div className="flex items-center gap-3 sm:gap-4 bg-base-100 dark:bg-base-100/50 hover:bg-base-300/30 dark:hover:bg-base-300/20 border border-base-content/5 dark:border-base-content/10 hover:border-base-content/10 dark:hover:border-base-content/20 rounded-xl px-4 py-3 transition-all duration-200 group">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${iconBg}`}>
                {isIncome ? <TrendingUp size={18} className="text-green-600 dark:text-green-400" /> : <TrendingDown size={18} className="text-red-500 dark:text-red-400" />}
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-base-content dark:text-base-content/90 truncate">{t.description || t.category}</p>
                <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-base-content/60 dark:text-base-content/50">{t.category}</span>
                    <span className="text-xs text-base-content/40">•</span>
                    <span className="text-xs text-base-content/60 dark:text-base-content/50">{fmtDate(t.date)}</span>
                </div>
            </div>
            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${badgeCls}`}>{t.type}</span>
            <span className={`text-right text-sm font-bold tabular-nums shrink-0 ${amountCls}`}>
                {isIncome ? '+' : '-'}{fmt(t.amount)}
            </span>
        </div>
    );
};

export default RecentTransactionItem;

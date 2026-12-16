import { ArrowDownRight, ArrowUpRight, TrendingDown, TrendingUp, Wallet, Target } from "lucide-react";

const SummaryStatCards = ({ stats, savingsRate, fmt }) => {
    const cards = [
        {
            label: 'Total Balance', value: fmt(stats.balance),
            icon: <Wallet size={20} className="text-white" />,
            iconBg: 'bg-linear-to-br from-blue-600 to-cyan-600',
            trend: stats.balance >= 0 ? 'up' : 'down',
            valueClass: stats.balance >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-500 dark:text-red-400'
        },
        {
            label: 'Total Income', value: fmt(stats.totalIncome),
            icon: <TrendingUp size={20} className="text-white" />,
            iconBg: 'bg-linear-to-br from-green-600 to-teal-600',
            trend: 'up',
            valueClass: 'text-green-600 dark:text-green-400'
        },
        {
            label: 'Total Expense', value: fmt(stats.totalExpense),
            icon: <TrendingDown size={20} className="text-white" />,
            iconBg: 'bg-linear-to-br from-red-600 to-orange-600',
            trend: 'down',
            valueClass: 'text-red-500 dark:text-red-400'
        },
        {
            label: 'Savings Rate', value: `${savingsRate}%`,
            icon: <Target size={20} className="text-white" />,
            iconBg: 'bg-linear-to-br from-purple-600 to-pink-600',
            trend: savingsRate >= 20 ? 'up' : 'down',
            valueClass: 'text-purple-600 dark:text-purple-400'
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {cards.map((card, i) => (
                <div key={i} className="card bg-base-200 dark:bg-base-200/50 border border-base-content/10 dark:border-base-content/20 shadow-sm p-3.5 sm:p-5 hover:shadow-md transition-shadow duration-200">
                    <div className="flex items-start justify-between mb-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.iconBg}`}>
                            {card.icon}
                        </div>
                        <div className={`flex items-center gap-0.5 text-xs font-semibold px-2 py-1 rounded-full ${card.trend === 'up' ? 'bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400' : 'bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400'}`}>
                            {card.trend === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                        </div>
                    </div>
                    <p className="text-[10px] sm:text-xs uppercase tracking-widest text-base-content/50 font-semibold mb-1">{card.label}</p>
                    <p className={`text-lg sm:text-2xl font-bold ${card.valueClass}`}>{card.value}</p>
                </div>
            ))}
        </div>
    );
};

export default SummaryStatCards;

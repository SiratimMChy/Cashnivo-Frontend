import { PiggyBank, CheckCircle2, TrendingUp, Target } from 'lucide-react';

const GoalSummaryCards = ({ goals, fmt }) => {
    const totalSaved = goals.reduce((sum, g) => sum + (g.savedAmount || 0), 0);
    const totalTarget = goals.reduce((sum, g) => sum + (g.targetAmount || 0), 0);
    const completedCount = goals.filter(g => g.savedAmount >= g.targetAmount).length;

    const items = [
        { label: 'Total Saved', value: fmt(totalSaved), icon: <PiggyBank size={18} className="text-white" />, bg: 'bg-linear-to-br from-blue-600 to-cyan-600' },
        { label: 'Total Target', value: fmt(totalTarget), icon: <Target size={18} className="text-white" />, bg: 'bg-linear-to-br from-purple-600 to-pink-600' },
        { label: 'Active Goals', value: goals.length - completedCount, icon: <TrendingUp size={18} className="text-white" />, bg: 'bg-linear-to-br from-amber-500 to-orange-600' },
        { label: 'Completed', value: completedCount, icon: <CheckCircle2 size={18} className="text-white" />, bg: 'bg-linear-to-br from-green-600 to-teal-600' },
    ];

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {items.map((item, idx) => (
                <div key={idx} className="card bg-base-200 dark:bg-base-200/50 border border-base-content/10 shadow-sm p-4">
                    <div className={`w-9 h-9 rounded-lg ${item.bg} flex items-center justify-center mb-3`}>{item.icon}</div>
                    <p className="text-[10px] sm:text-xs uppercase tracking-widest text-base-content/50 font-semibold">{item.label}</p>
                    <p className="text-lg sm:text-2xl font-bold text-base-content mt-1">{item.value}</p>
                </div>
            ))}
        </div>
    );
};

export default GoalSummaryCards;

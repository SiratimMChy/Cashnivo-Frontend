import { Plus, Edit2, Trash2, Calendar } from 'lucide-react';

const GoalCard = ({ goal, fmt, onEdit, onDelete, onDeposit }) => {
    const percent = Math.min((goal.savedAmount / goal.targetAmount) * 100, 100);
    const isCompleted = goal.savedAmount >= goal.targetAmount;
    const remaining = Math.max(goal.targetAmount - goal.savedAmount, 0);

    let deadlineText = 'No deadline';
    let deadlineColor = 'text-base-content/50';
    if (isCompleted) {
        deadlineText = 'Goal Reached';
        deadlineColor = 'text-green-600 dark:text-green-400';
    } else if (goal.deadline) {
        const diffDays = Math.ceil((new Date(goal.deadline) - new Date().setHours(0, 0, 0, 0)) / (1000 * 60 * 60 * 24));
        if (diffDays < 0) {
            deadlineText = `${Math.abs(diffDays)}d overdue`;
            deadlineColor = 'text-red-500';
        } else if (diffDays === 0) {
            deadlineText = 'Due today';
            deadlineColor = 'text-amber-500';
        } else {
            deadlineText = `${diffDays}d left`;
            deadlineColor = 'text-base-content/60';
        }
    }

    return (
        <div className="card bg-base-200 dark:bg-base-200/50 border border-base-content/10 shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition-all">
            <div>
                <div className="flex justify-between items-start gap-2 mb-3">
                    <div>
                        <span className="text-[10px] uppercase tracking-widest font-bold px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400">
                            {goal.category}
                        </span>
                        <h3 className="text-lg font-bold text-base-content mt-2">{goal.title}</h3>
                    </div>
                    <div className="flex gap-1">
                        <button onClick={() => onEdit(goal)} className="btn btn-sm btn-ghost btn-square text-base-content/60 hover:text-blue-500 rounded-lg">
                            <Edit2 size={15} />
                        </button>
                        <button onClick={() => onDelete(goal._id)} className="btn btn-sm btn-ghost btn-square text-base-content/60 hover:text-error rounded-lg">
                            <Trash2 size={15} />
                        </button>
                    </div>
                </div>

                <div className="mt-4 mb-2 flex justify-between items-end">
                    <span className="text-2xl font-extrabold text-base-content">{fmt(goal.savedAmount)}</span>
                    <span className="text-xs font-medium text-base-content/60">of {fmt(goal.targetAmount)}</span>
                </div>

                <div className="w-full bg-base-300 rounded-full h-3 mb-2 overflow-hidden">
                    <div
                        className={`h-3 rounded-full transition-all duration-500 ${isCompleted ? 'bg-green-500' : 'bg-gradient-to-r from-blue-600 to-cyan-600'}`}
                        style={{ width: `${percent}%` }}
                    ></div>
                </div>

                <div className="flex justify-between items-center text-xs font-semibold">
                    <span className={isCompleted ? 'text-green-600 dark:text-green-400' : 'text-base-content/60'}>
                        {percent.toFixed(0)}% Saved
                    </span>
                    <span className={`flex items-center gap-1 ${deadlineColor}`}>
                        <Calendar size={12} />
                        {deadlineText}
                    </span>
                </div>
            </div>

            <div className="mt-5 pt-4 border-t border-base-content/10 flex items-center justify-between gap-2">
                <span className="text-xs text-base-content/60">
                    {isCompleted ? 'Target achieved!' : `${fmt(remaining)} remaining`}
                </span>
                <button
                    onClick={() => onDeposit(goal)}
                    className="btn btn-sm bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-none rounded-lg"
                >
                    <Plus size={14} /> Add Funds
                </button>
            </div>
        </div>
    );
};

export default GoalCard;

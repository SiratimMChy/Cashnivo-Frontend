import { Trash2, Edit2 } from 'lucide-react';

const BudgetCard = ({ budget, spent, fmt, onEdit, onDelete }) => {
    const percent = Math.min((spent / budget.amount) * 100, 100);
    const isOver = spent > budget.amount;

    let barColor = "bg-green-500";
    if (percent > 75 && percent <= 100) barColor = "bg-warning";
    if (isOver) barColor = "bg-error";

    return (
        <div className={`card bg-base-200 border ${isOver ? 'border-error/50 shadow-error/10' : 'border-base-content/10'} shadow-sm p-6 relative overflow-hidden transition-all hover:shadow-md`}>
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-xl font-bold text-base-content">{budget.category}</h3>
                    <p className="text-sm text-base-content/60 mt-1">Monthly Limit</p>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => onEdit(budget)} className="btn btn-sm btn-ghost btn-square text-base-content/60 hover:text-blue-500 rounded-lg">
                        <Edit2 size={16} />
                    </button>
                    <button onClick={() => onDelete(budget._id)} className="btn btn-sm btn-ghost btn-square text-base-content/60 hover:text-error rounded-lg">
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>

            <div className="mt-4 mb-2 flex justify-between items-end">
                <div className="text-2xl font-extrabold text-base-content">{fmt(spent)}</div>
                <div className="text-sm font-medium text-base-content/60">of {fmt(budget.amount)}</div>
            </div>

            <div className="w-full bg-base-300 rounded-full h-3 mb-2 overflow-hidden">
                <div className={`${barColor} h-3 rounded-full transition-all duration-500`} style={{ width: `${percent}%` }}></div>
            </div>

            <div className="flex justify-between text-xs font-semibold">
                <span className={isOver ? 'text-error' : 'text-base-content/60'}>{percent.toFixed(0)}% Used</span>
                <span className={isOver ? 'text-error' : 'text-success'}>
                    {isOver ? `-${fmt(spent - budget.amount)} Over` : `+${fmt(budget.amount - spent)} Left`}
                </span>
            </div>
        </div>
    );
};

export default BudgetCard;

import { Trash2, TrendingUp, TrendingDown, Pencil } from 'lucide-react';

const TransactionRow = ({ t, index, fmt, fmtDate, deletingId, onEdit, onDelete, isMobile = false }) => {
    const isIncome = t.type?.toLowerCase() === 'income';
    const iconBg = isIncome ? 'bg-green-100 dark:bg-green-500/20' : 'bg-red-100 dark:bg-red-500/20';
    const amountCls = isIncome ? 'text-green-600 dark:text-green-400' : 'text-red-500 dark:text-red-400';
    const badgeCls = isIncome ? 'bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400' : 'bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400';
    const Icon = isIncome ? TrendingUp : TrendingDown;

    if (isMobile) {
        return (
            <div className="flex items-center gap-2.5 bg-base-100 dark:bg-base-100/50 border border-base-content/5 dark:border-base-content/10 rounded-xl px-3 py-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${iconBg}`}>
                    <Icon size={14} className={isIncome ? 'text-green-600' : 'text-red-500'} />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-base-content dark:text-base-content/90 truncate">{t.description || t.category}</p>
                    <p className="text-[11px] text-base-content/40 dark:text-base-content/50 truncate">{fmtDate(t.date)} · {t.category}</p>
                </div>
                <div className="text-right shrink-0">
                    <p className={`text-[13px] font-bold tabular-nums ${amountCls}`}>{isIncome ? '+' : '-'}{fmt(t.amount)}</p>
                    <div className="flex justify-end gap-1 mt-1">
                        <button onClick={() => onEdit(t)} className="p-1 text-base-content/30 hover:text-blue-600 rounded-lg"><Pencil size={12} /></button>
                        <button onClick={() => onDelete(t._id)} disabled={deletingId === t._id} className="p-1 text-base-content/30 hover:text-red-500 rounded-lg disabled:opacity-40">
                            {deletingId === t._id ? <span className="loading loading-spinner loading-xs"></span> : <Trash2 size={12} />}
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-[2rem_2fr_1fr_1fr_7rem_5rem] gap-x-4 items-center bg-base-100 dark:bg-base-100/50 hover:bg-base-300/40 dark:hover:bg-base-300/20 border border-base-content/5 dark:border-base-content/10 rounded-xl px-4 py-3 transition-all duration-150">
            <span className="text-xs text-base-content/30 font-semibold">{index}</span>
            <div className="flex items-center gap-3 min-w-0">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${iconBg}`}>
                    <Icon size={14} className={isIncome ? 'text-green-600' : 'text-red-500'} />
                </div>
                <div className="min-w-0">
                    <p className="text-sm font-semibold text-base-content dark:text-base-content/90 truncate">{t.description || 'No description'}</p>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${badgeCls}`}>{t.type}</span>
                </div>
            </div>
            <span className="text-sm text-base-content/60 font-medium truncate">{t.category}</span>
            <span className="text-sm text-base-content/50">{fmtDate(t.date)}</span>
            <span className={`text-right text-sm font-bold ${isIncome ? 'text-green-600' : 'text-red-500'}`}>{isIncome ? '+' : '-'}{fmt(t.amount)}</span>
            <div className="flex justify-center gap-1.5">
                <button onClick={() => onEdit(t)} className="p-1.5 text-base-content/30 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-500/10 rounded-lg transition-colors" title="Edit"><Pencil size={14} /></button>
                <button onClick={() => onDelete(t._id)} disabled={deletingId === t._id} className="p-1.5 text-base-content/30 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors disabled:opacity-40" title="Delete">
                    {deletingId === t._id ? <span className="loading loading-spinner loading-xs"></span> : <Trash2 size={14} />}
                </button>
            </div>
        </div>
    );
};

export default TransactionRow;

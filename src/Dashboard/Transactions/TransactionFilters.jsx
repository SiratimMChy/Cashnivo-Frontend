import { Search, Calendar, X, ChevronDown, Filter } from 'lucide-react';

const fmtMonthLabel = (ym) => {
    const [y, m] = ym.split('-');
    return new Date(Number(y), Number(m) - 1, 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

const TransactionFilters = ({ searchQuery, onSearchChange, onClearSearch, selectedMonth, onMonthChange, monthOptions }) => {
    const selectedLabel = selectedMonth === 'all' ? 'All Months' : fmtMonthLabel(selectedMonth);

    return (
        <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/40" />
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search by description or category..."
                    className="input input-bordered w-full pl-10 pr-9 bg-base-200/60 dark:bg-base-200/40 border-base-content/10 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm"
                />
                {searchQuery && (
                    <button type="button" onClick={onClearSearch} className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/40 hover:text-base-content" aria-label="Clear search">
                        <X size={15} />
                    </button>
                )}
            </div>

            <div className="dropdown dropdown-end shrink-0">
                <div tabIndex={0} role="button" className="w-full sm:w-44 flex items-center justify-between gap-2 bg-base-200/80 dark:bg-base-200/50 border border-base-content/15 hover:border-blue-500/40 rounded-lg px-3.5 py-2.5 text-sm font-semibold text-base-content cursor-pointer transition-colors">
                    <span className="flex items-center gap-2 truncate">
                        <Calendar size={15} className="text-blue-600 shrink-0" />
                        <span className="truncate">{selectedLabel}</span>
                    </span>
                    <ChevronDown size={15} className="text-base-content/60 shrink-0" />
                </div>
                <ul tabIndex={0} className="dropdown-content z-30 menu p-1.5 shadow-xl bg-base-100 border border-base-content/15 rounded-xl w-48 mt-1.5 max-h-60 overflow-y-auto flex-nowrap">
                    <li>
                        <button type="button" onClick={() => { onMonthChange('all'); document.activeElement?.blur(); }} className={`rounded-lg text-xs font-semibold ${selectedMonth === 'all' ? 'bg-linear-to-r from-blue-600 to-cyan-600 text-white' : 'text-base-content hover:bg-base-200'}`}>
                            All Months
                        </button>
                    </li>
                    {monthOptions.map(ym => (
                        <li key={ym}>
                            <button type="button" onClick={() => { onMonthChange(ym); document.activeElement?.blur(); }} className={`rounded-lg text-xs font-semibold ${selectedMonth === ym ? 'bg-linear-to-r from-blue-600 to-cyan-600 text-white' : 'text-base-content hover:bg-base-200'}`}>
                                {fmtMonthLabel(ym)}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default TransactionFilters;

export const TypeFilterDropdown = ({ filter, onChange }) => (
    <div className="dropdown dropdown-end shrink-0">
        <div tabIndex={0} role="button" className="flex items-center gap-1.5 bg-base-200 border border-base-content/15 hover:border-blue-500/40 rounded-xl px-2.5 py-1.5 sm:px-3 sm:py-2 text-xs sm:text-sm font-semibold text-base-content cursor-pointer transition-colors whitespace-nowrap">
            <Filter size={14} className="text-blue-600 shrink-0" />
            <span>{filter === 'all' ? 'All Records' : filter.charAt(0).toUpperCase() + filter.slice(1)}</span>
            <ChevronDown size={14} className="text-base-content/60 shrink-0" />
        </div>
        <ul tabIndex={0} className="dropdown-content z-30 menu p-1.5 shadow-xl bg-base-100 border border-base-content/15 rounded-xl w-40 mt-1.5">
            {[{ v: 'all', l: 'All Records' }, { v: 'income', l: 'Income' }, { v: 'expense', l: 'Expense' }].map(opt => (
                <li key={opt.v}>
                    <button type="button" onClick={() => { onChange(opt.v); document.activeElement?.blur(); }} className={`rounded-lg text-xs font-semibold ${filter === opt.v ? 'bg-linear-to-r from-blue-600 to-cyan-600 text-white' : 'text-base-content hover:bg-base-200'}`}>
                        {opt.l}
                    </button>
                </li>
            ))}
        </ul>
    </div>
);

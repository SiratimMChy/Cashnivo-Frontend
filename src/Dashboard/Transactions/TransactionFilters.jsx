import { Search, Calendar, X } from 'lucide-react';

const fmtMonthLabel = (ym) => {
    const [y, m] = ym.split('-');
    return new Date(Number(y), Number(m) - 1, 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

const TransactionFilters = ({ searchQuery, onSearchChange, onClearSearch, selectedMonth, onMonthChange, monthOptions }) => {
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
                    <button
                        type="button"
                        onClick={onClearSearch}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/40 hover:text-base-content"
                        aria-label="Clear search"
                    >
                        <X size={15} />
                    </button>
                )}
            </div>
            <div className="flex items-center gap-2 bg-base-200/60 dark:bg-base-200/40 border border-base-content/10 rounded-lg px-3">
                <Calendar size={15} className="text-base-content/40 shrink-0" />
                <select
                    value={selectedMonth}
                    onChange={(e) => onMonthChange(e.target.value)}
                    className="select select-ghost select-sm bg-transparent focus:outline-none text-sm font-medium text-base-content"
                    aria-label="Filter by month"
                >
                    <option value="all">All Months</option>
                    {monthOptions.map(ym => <option key={ym} value={ym}>{fmtMonthLabel(ym)}</option>)}
                </select>
            </div>
        </div>
    );
};

export default TransactionFilters;

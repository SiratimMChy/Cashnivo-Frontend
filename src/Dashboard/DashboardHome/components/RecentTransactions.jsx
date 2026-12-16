import { Link } from "react-router";
import { Wallet } from "lucide-react";
import RecentTransactionItem from "./RecentTransactionItem";

const RecentTransactions = ({ transactions, fmt, fmtCompact, fmtDate }) => {
    return (
        <div className="card bg-base-200 dark:bg-base-200/50 border border-base-content/10 dark:border-base-content/20 shadow-sm p-3.5 sm:p-6">
            <div className="flex items-center justify-between gap-2 mb-5 sm:mb-6">
                <div className="min-w-0">
                    <h3 className="font-bold text-base-content dark:text-base-content/90 text-[13px] sm:text-lg whitespace-nowrap">Recent Transactions</h3>
                    <p className="text-[10px] sm:text-xs text-base-content/50 mt-0.5 sm:mt-1">{transactions.length} total records</p>
                </div>
                <Link
                    to="/dashboard/transactions"
                    className="text-[10px] sm:text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 border border-blue-200 dark:border-blue-500/30 hover:border-blue-400 px-2 sm:px-3 py-1 sm:py-2 rounded-lg transition-all whitespace-nowrap shrink-0 bg-blue-50 dark:bg-blue-500/10"
                >
                    View all →
                </Link>
            </div>

            {transactions.length === 0 ? (
                <div className="text-center py-12 sm:py-16">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-base-300 dark:bg-base-300/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Wallet size={28} className="text-base-content/30" />
                    </div>
                    <p className="text-base-content/70 font-semibold text-sm sm:text-base">No transactions yet</p>
                    <p className="text-base-content/50 text-xs sm:text-sm mt-2">Add your first one to get started</p>
                    <Link
                        to="/dashboard/add-transaction"
                        className="inline-block mt-5 px-4 py-2 text-sm font-semibold text-white bg-linear-to-r from-blue-600 to-cyan-600 hover:opacity-90 rounded-lg transition-opacity"
                    >
                        + Add Transaction
                    </Link>
                </div>
            ) : (
                <>
                    <div className="hidden md:block space-y-2">
                        {transactions.slice(0, 3).map((t, i) => (
                            <RecentTransactionItem key={t._id || i} t={t} fmt={fmt} fmtCompact={fmtCompact} fmtDate={fmtDate} />
                        ))}
                    </div>
                    <div className="md:hidden space-y-2.5">
                        {transactions.slice(0, 4).map((t, i) => (
                            <RecentTransactionItem key={t._id || i} t={t} fmt={fmt} fmtCompact={fmtCompact} fmtDate={fmtDate} isMobile />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default RecentTransactions;

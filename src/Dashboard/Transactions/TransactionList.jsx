import { Activity } from 'lucide-react';
import { Link } from 'react-router';
import TransactionRow from './TransactionRow';

const TransactionList = ({
    filtered, paginatedData, filter, currentPage, setCurrentPage,
    totalPages, itemsPerPage, fmt, fmtDate, deletingId, onEdit, onDelete
}) => {
    return (
        <>
            <div className="card bg-base-200 dark:bg-base-200/50 border border-base-content/10 dark:border-base-content/20 shadow-sm p-4 sm:p-6">
                {filtered.length === 0 ? (
                    <div className="text-center py-14">
                        <div className="w-14 h-14 bg-base-300 dark:bg-base-300/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <Activity size={26} className="text-base-content/30" />
                        </div>
                        <p className="text-base-content/50 font-semibold">No records found</p>
                        <p className="text-base-content/30 text-sm mt-1">
                            {filter === 'all' ? "You haven't added any transactions yet." : `No ${filter} records to show.`}
                        </p>
                        <Link to="/dashboard/add-transaction" className="inline-block mt-4 text-sm font-semibold text-blue-600 hover:underline">+ Add Transaction</Link>
                    </div>
                ) : (
                    <>
                        <div className="hidden md:block overflow-x-auto">
                            <div className="grid grid-cols-[2rem_2fr_1fr_1fr_7rem_5rem] gap-x-4 px-4 pb-2 text-[10px] uppercase tracking-widest text-base-content/30 font-bold">
                                <span>#</span><span>Details</span><span>Category</span><span>Date</span><span className="text-right">Amount</span><span className="text-center">Actions</span>
                            </div>
                            <div className="space-y-1.5">
                                {paginatedData.map((t, i) => (
                                    <TransactionRow key={t._id} t={t} index={(currentPage - 1) * itemsPerPage + i + 1} fmt={fmt} fmtDate={fmtDate} deletingId={deletingId} onEdit={onEdit} onDelete={onDelete} />
                                ))}
                            </div>
                        </div>
                        <div className="md:hidden space-y-2">
                            {paginatedData.map((t) => (
                                <TransactionRow key={t._id} t={t} fmt={fmt} fmtDate={fmtDate} deletingId={deletingId} onEdit={onEdit} onDelete={onDelete} isMobile />
                            ))}
                        </div>
                    </>
                )}
            </div>

            {filtered.length > itemsPerPage && (
                <div className="flex items-center justify-center gap-2 mt-6">
                    <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="btn btn-sm btn-outline rounded-lg disabled:opacity-50">Previous</button>
                    <div className="flex items-center gap-1">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                            <button key={page} onClick={() => setCurrentPage(page)} className={`btn btn-sm rounded-lg ${currentPage === page ? 'bg-linear-to-r from-blue-600 to-cyan-600 text-white border-none' : 'btn-outline'}`}>
                                {page}
                            </button>
                        ))}
                    </div>
                    <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="btn btn-sm btn-outline rounded-lg disabled:opacity-50">Next</button>
                </div>
            )}
        </>
    );
};

export default TransactionList;

import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../Provider/AuthProvider';
import axiosInstance from '../../api/axiosInstance';
import { toast } from 'react-toastify';
import { Filter } from 'lucide-react';
import Swal from 'sweetalert2';
import ExportTransactions from './ExportTransactions';
import TransactionFilters from './TransactionFilters';
import TransactionList from './TransactionList';
import EditTransactionModal from './EditTransactionModal';

const Transactions = () => {
    const { user, fmt } = useContext(AuthContext);
    const [transactions, setTransactions] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedMonth, setSelectedMonth] = useState('all');
    const [deletingId, setDeletingId] = useState(null);
    const [editingTx, setEditingTx] = useState(null);
    const [saving, setSaving] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    useEffect(() => {
        if (!user?.email) return;
        Promise.all([
            axiosInstance.get(`/transactions?email=${encodeURIComponent(user.email)}`),
            axiosInstance.get(`/categories?email=${encodeURIComponent(user.email)}`),
        ])
            .then(([txRes, catRes]) => { setTransactions(Array.isArray(txRes.data) ? txRes.data : []); setCategories(Array.isArray(catRes.data) ? catRes.data : []); })
            .catch(() => toast.error('Failed to load data.'))
            .finally(() => setLoading(false));
    }, [user?.email]);

    const monthOptions = Array.from(new Set(transactions.map(t => { const d = new Date(t.date); return isNaN(d.getTime()) ? null : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; }).filter(Boolean))).sort((a, b) => b.localeCompare(a));
    const filtered = transactions.filter(t => {
        const d = new Date(t.date);
        const ym = !isNaN(d.getTime()) ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}` : '';
        const q = searchQuery.trim().toLowerCase();
        return (filter === 'all' || t.type?.toLowerCase() === filter.toLowerCase()) && (selectedMonth === 'all' || ym === selectedMonth) && (!q || (t.description || '').toLowerCase().includes(q) || (t.category || '').toLowerCase().includes(q));
    });
    const paginatedData = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
    const categoryOptions = categories.filter(c => c.type?.toLowerCase() === editingTx?.type?.toLowerCase()).map(c => c.name);
    const fmtDate = d => new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

    const handleDelete = (id) => {
        Swal.fire({ title: 'Are you sure?', text: "You won't be able to revert this!", icon: 'warning', showCancelButton: true, confirmButtonColor: '#ef4444', cancelButtonColor: '#6b7280', confirmButtonText: 'Yes, delete it!' })
            .then((result) => {
                if (!result.isConfirmed) return;
                setDeletingId(id);
                axiosInstance.delete(`/transactions/${id}`)
                    .then(() => { setTransactions(prev => prev.filter(t => t._id !== id)); toast.success('Transaction deleted.'); })
                    .catch(() => toast.error('Failed to delete transaction.'))
                    .finally(() => setDeletingId(null));
            });
    };

    const handleEditSave = () => {
        if (!editingTx.amount || !editingTx.category || !editingTx.date) return toast.error('Please fill in all required fields.');
        const amount = parseFloat(editingTx.amount);
        if (isNaN(amount) || amount <= 0) return toast.error('Please enter a valid amount.');
        setSaving(true);
        const updated = { ...editingTx, amount };
        axiosInstance.put(`/transactions/${editingTx._id}`, updated)
            .then(() => { setTransactions(prev => prev.map(t => t._id === editingTx._id ? updated : t)); toast.success('Transaction updated.'); document.getElementById('edit_modal').close(); setEditingTx(null); })
            .catch(() => toast.error('Failed to update transaction.'))
            .finally(() => setSaving(false));
    };

    if (loading) return <div className="flex justify-center items-center min-h-screen"><span className="loading loading-spinner loading-lg"></span></div>;
    return (
        <div className="min-h-screen bg-base-100 px-3 py-6 sm:px-6 lg:px-10">
            <div className="max-w-7xl mx-auto space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <p className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.25em] font-extrabold bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Cashnivo</p>
                        <h1 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-base-content mt-1">Transactions</h1>
                        <p className="mt-1.5 text-xs sm:text-base text-base-content/60">{filtered.length === transactions.length ? `${transactions.length} total records` : `Showing ${filtered.length} of ${transactions.length} records`}</p>
                    </div>
                    <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
                        <ExportTransactions transactions={filtered} filter={filter} />
                        <div className="flex items-center gap-2 bg-base-200 border border-base-content/10 rounded-xl px-3 py-2">
                            <Filter size={15} className="text-base-content/40 shrink-0" />
                            <select value={filter} onChange={(e) => { setFilter(e.target.value); setCurrentPage(1); }} className="bg-transparent text-sm font-medium focus:outline-none text-base-content">
                                <option value="all">All Records</option><option value="income">Income</option><option value="expense">Expense</option>
                            </select>
                        </div>
                    </div>
                </div>
                <TransactionFilters searchQuery={searchQuery} onSearchChange={(v) => { setSearchQuery(v); setCurrentPage(1); }} onClearSearch={() => { setSearchQuery(''); setCurrentPage(1); }} selectedMonth={selectedMonth} onMonthChange={(v) => { setSelectedMonth(v); setCurrentPage(1); }} monthOptions={monthOptions} />
                <TransactionList filtered={filtered} paginatedData={paginatedData} filter={filter} currentPage={currentPage} setCurrentPage={setCurrentPage} totalPages={Math.ceil(filtered.length / itemsPerPage)} itemsPerPage={itemsPerPage} fmt={fmt} fmtDate={fmtDate} deletingId={deletingId} onEdit={(t) => { setEditingTx({ ...t }); document.getElementById('edit_modal').showModal(); }} onDelete={handleDelete} />
            </div>
            <EditTransactionModal editingTx={editingTx} categoryOptions={categoryOptions} saving={saving} onChange={(e) => setEditingTx(prev => ({ ...prev, [e.target.name]: e.target.value, ...(e.target.name === 'type' ? { category: '' } : {}) }))} onSave={handleEditSave} />
        </div>
    );
};

export default Transactions;

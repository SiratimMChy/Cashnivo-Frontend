import { useState, useEffect, useContext } from 'react';
import axiosInstance from '../../api/axiosInstance';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';
import { AuthContext } from '../../Provider/AuthProvider';
import { Plus, Target } from 'lucide-react';
import BudgetCard from './BudgetCard';
import BudgetModal from './BudgetModal';
import { calculateSpent } from './budgetUtils';

const Budgets = () => {
    const { user, fmt } = useContext(AuthContext);
    const [budgets, setBudgets] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshKey, setRefreshKey] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({ category: '', amount: '' });
    const [editingId, setEditingId] = useState(null);
    useEffect(() => {
        if (!user?.email) return;
        let isActive = true;
        Promise.all([
            axiosInstance.get(`/budgets?email=${encodeURIComponent(user.email)}`).catch(() => ({ data: [] })),
            axiosInstance.get(`/transactions?email=${encodeURIComponent(user.email)}`),
            axiosInstance.get(`/categories?email=${encodeURIComponent(user.email)}`),
        ]).then(([budgetsRes, txRes, catRes]) => {
            if (!isActive) return;
            setBudgets(Array.isArray(budgetsRes.data) ? budgetsRes.data : []);
            setTransactions(Array.isArray(txRes.data) ? txRes.data : []);
            setCategories(Array.isArray(catRes.data) ? catRes.data : []);
            setLoading(false);
        }).catch(() => { if (isActive) { toast.error("Failed to load budgets data."); setLoading(false); } });
        return () => { isActive = false; };
    }, [user?.email, refreshKey]);
    useEffect(() => {
        if (budgets.length === 0 || transactions.length === 0) return;
        const overBudgetCategories = budgets.filter(b => calculateSpent(transactions, b.category) > b.amount).map(b => b.category);
        if (overBudgetCategories.length > 0 && !sessionStorage.getItem('budgetWarningShowed')) {
            toast.warning(`Limit Exceeded: You have exceeded your budget for ${overBudgetCategories.join(', ')}`);
            sessionStorage.setItem('budgetWarningShowed', 'true');
        }
    }, [budgets, transactions]);
    const handleOpenModal = (budget = null) => {
        setFormData(budget ? { category: budget.category, amount: budget.amount } : { category: '', amount: '' });
        setEditingId(budget ? budget._id : null);
        setIsModalOpen(true);
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.category || !formData.amount) return toast.error('Please fill in all fields');
        const payload = { email: user.email, category: formData.category, amount: parseFloat(formData.amount) };
        try {
            if (editingId) { await axiosInstance.put(`/budgets/${editingId}`, payload); toast.success('Budget updated!'); }
            else { await axiosInstance.post('/budgets', payload); toast.success('Budget created!'); }
            setIsModalOpen(false);
            setRefreshKey(prev => prev + 1);
        } catch { toast.error('Failed to save budget.'); }
    };
    const handleDelete = (id) => {
        Swal.fire({ title: 'Are you sure?', text: "You won't be able to revert this!", icon: 'warning', showCancelButton: true, confirmButtonColor: '#3085d6', cancelButtonColor: '#d33', confirmButtonText: 'Yes, delete it!' }).then(async (result) => {
            if (!result.isConfirmed) return;
            try { await axiosInstance.delete(`/budgets/${id}`); toast.success('Budget deleted!'); setRefreshKey(prev => prev + 1); }
            catch { toast.error('Failed to delete budget.'); }
        });
    };
    if (loading) return <div className="min-h-screen bg-base-100 p-6 flex justify-center items-center"><span className="loading loading-spinner loading-lg text-blue-600"></span></div>;
    return (
        <div className="min-h-screen bg-base-100 px-4 py-8 lg:px-10">
            <div className="max-w-6xl mx-auto space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <p className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.25em] font-extrabold text-blue-600">Cashnivo</p>
                        <h1 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-base-content mt-1">Monthly Budgets</h1>
                        <p className="text-xs sm:text-base text-base-content/70 mt-1.5">Set monthly limits for your expenses and track your progress.</p>
                    </div>
                    <button onClick={() => handleOpenModal()} className="btn bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-none shadow-md rounded-lg"><Plus size={18} /> Add Budget</button>
                </div>
                {budgets.length === 0 ? (
                    <div className="text-center py-16 bg-base-200 rounded-3xl border border-base-content/10">
                        <Target className="mx-auto h-16 w-16 text-base-content/30 mb-4" />
                        <h3 className="text-xl font-bold text-base-content mb-2">No Budgets Set</h3>
                        <p className="text-base-content/60 mb-6">Start saving by setting a limit on your monthly expenses.</p>
                        <button onClick={() => handleOpenModal()} className="btn btn-outline border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white rounded-lg">Create First Budget</button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {budgets.map(b => <BudgetCard key={b._id} budget={b} spent={calculateSpent(transactions, b.category)} fmt={fmt} onEdit={handleOpenModal} onDelete={handleDelete} />)}
                    </div>
                )}
                {isModalOpen && <BudgetModal editingId={editingId} formData={formData} setFormData={setFormData} expenseCategories={categories.filter(c => c.type === 'expense').map(c => c.name)} onSubmit={handleSubmit} onClose={() => setIsModalOpen(false)} />}
            </div>
        </div>
    );
};

export default Budgets;

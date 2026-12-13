import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../Provider/AuthProvider';
import axiosInstance from '../../api/axiosInstance';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import { PiggyBank, Plus } from 'lucide-react';
import GoalCard from './GoalCard';
import GoalSummaryCards from './GoalSummaryCards';
import { GoalFormModal, DepositModal } from './GoalModals';

const SavingsGoals = () => {
    const { user, fmt } = useContext(AuthContext);
    const [goals, setGoals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshKey, setRefreshKey] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [depositGoal, setDepositGoal] = useState(null);
    const [depositAmount, setDepositAmount] = useState('');
    const [formData, setFormData] = useState({ title: '', category: 'Emergency', targetAmount: '', savedAmount: '', deadline: '' });
    useEffect(() => {
        if (!user?.email) return;
        let isActive = true;
        axiosInstance.get(`/goals?email=${encodeURIComponent(user.email)}`)
            .then(res => { if (isActive) { setGoals(Array.isArray(res.data) ? res.data : []); setLoading(false); } })
            .catch(() => { if (isActive) { toast.error('Failed to load savings goals.'); setLoading(false); } });
        return () => { isActive = false; };
    }, [user?.email, refreshKey]);
    const handleOpenModal = (goal = null) => {
        setFormData(goal ? { title: goal.title, category: goal.category || 'Other', targetAmount: String(goal.targetAmount), savedAmount: String(goal.savedAmount), deadline: goal.deadline || '' } : { title: '', category: 'Emergency', targetAmount: '', savedAmount: '0', deadline: '' });
        setEditingId(goal ? goal._id : null);
        setIsModalOpen(true);
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        const title = formData.title.trim();
        const target = parseFloat(formData.targetAmount);
        const saved = parseFloat(formData.savedAmount || '0');
        if (!title || isNaN(target) || target <= 0 || isNaN(saved) || saved < 0) return toast.error('Please enter a valid title and amounts.');
        const payload = { email: user.email, title, category: formData.category, targetAmount: target, savedAmount: saved, deadline: formData.deadline };
        try {
            if (editingId) { await axiosInstance.put(`/goals/${editingId}`, payload); toast.success('Savings goal updated!'); }
            else { await axiosInstance.post('/goals', { ...payload, createdAt: new Date().toISOString() }); toast.success('Savings goal created!'); }
            setIsModalOpen(false);
            setRefreshKey(prev => prev + 1);
        } catch { toast.error('Failed to save goal.'); }
    };
    const handleDeposit = async (e) => {
        e.preventDefault();
        const amt = parseFloat(depositAmount);
        if (isNaN(amt) || amt <= 0) return toast.error('Please enter a valid deposit amount.');
        try {
            await axiosInstance.put(`/goals/${depositGoal._id}`, { title: depositGoal.title, category: depositGoal.category, targetAmount: depositGoal.targetAmount, savedAmount: (depositGoal.savedAmount || 0) + amt, deadline: depositGoal.deadline || '', email: user.email });
            toast.success(`Added ${fmt(amt)} to ${depositGoal.title}!`);
            setDepositGoal(null); setDepositAmount(''); setRefreshKey(prev => prev + 1);
        } catch { toast.error('Failed to add funds.'); }
    };
    const handleDelete = (id) => {
        Swal.fire({ title: 'Are you sure?', text: "This savings goal will be removed.", icon: 'warning', showCancelButton: true, confirmButtonColor: '#ef4444', cancelButtonColor: '#6b7280', confirmButtonText: 'Yes, delete it!' })
            .then(async (result) => {
                if (!result.isConfirmed) return;
                try { await axiosInstance.delete(`/goals/${id}`); toast.success('Savings goal deleted.'); setRefreshKey(prev => prev + 1); }
                catch { toast.error('Failed to delete goal.'); }
            });
    };
    if (loading) return <div className="min-h-screen bg-base-100 p-6 flex justify-center items-center"><span className="loading loading-spinner loading-lg text-blue-600"></span></div>;
    return (
        <div className="min-h-screen bg-base-100 px-4 py-8 lg:px-10">
            <div className="max-w-6xl mx-auto space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <p className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.25em] font-extrabold bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Cashnivo</p>
                        <h1 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-base-content mt-1">Savings Goals</h1>
                        <p className="text-xs sm:text-base text-base-content/70 mt-1.5">Set targets, add funds, and track your financial milestones.</p>
                    </div>
                    <button onClick={() => handleOpenModal()} className="btn bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-none shadow-md rounded-lg"><Plus size={18} /> Add Goal</button>
                </div>
                <GoalSummaryCards goals={goals} fmt={fmt} />
                {goals.length === 0 ? (
                    <div className="text-center py-16 bg-base-200 dark:bg-base-200/50 rounded-3xl border border-base-content/10">
                        <PiggyBank className="mx-auto h-16 w-16 text-base-content/30 mb-4" />
                        <h3 className="text-xl font-bold text-base-content mb-2">No Savings Goals Yet</h3>
                        <p className="text-base-content/60 mb-6 text-sm">Create your first goal to start building your savings.</p>
                        <button onClick={() => handleOpenModal()} className="btn btn-outline border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white rounded-lg">Create First Goal</button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {goals.map(goal => <GoalCard key={goal._id} goal={goal} fmt={fmt} onEdit={handleOpenModal} onDelete={handleDelete} onDeposit={(g) => { setDepositGoal(g); setDepositAmount(''); }} />)}
                    </div>
                )}
                {isModalOpen && <GoalFormModal editingId={editingId} formData={formData} setFormData={setFormData} onSubmit={handleSubmit} onClose={() => setIsModalOpen(false)} />}
                {depositGoal && <DepositModal depositGoal={depositGoal} depositAmount={depositAmount} setDepositAmount={setDepositAmount} onSubmit={handleDeposit} onClose={() => setDepositGoal(null)} />}
            </div>
        </div>
    );
};

export default SavingsGoals;

import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../Provider/AuthProvider';
import axiosInstance from '../../api/axiosInstance';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import { PiggyBank, Plus, Edit2, Trash2, CheckCircle2, Calendar, TrendingUp, Target } from 'lucide-react';

const GOAL_CATEGORIES = ['Emergency', 'Travel', 'Gadget', 'Education', 'Home', 'Other'];

const SavingsGoals = () => {
    const { user, fmt } = useContext(AuthContext);

    const [goals, setGoals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshKey, setRefreshKey] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [depositGoal, setDepositGoal] = useState(null);
    const [depositAmount, setDepositAmount] = useState('');
    const [formData, setFormData] = useState({
        title: '',
        category: 'Emergency',
        targetAmount: '',
        savedAmount: '',
        deadline: ''
    });

    useEffect(() => {
        if (!user?.email) return;
        let isActive = true;

        axiosInstance.get(`/goals?email=${encodeURIComponent(user.email)}`)
            .then(res => {
                if (!isActive) return;
                setGoals(Array.isArray(res.data) ? res.data : []);
                setLoading(false);
            })
            .catch(() => {
                if (!isActive) return;
                toast.error('Failed to load savings goals.');
                setLoading(false);
            });

        return () => {
            isActive = false;
        };
    }, [user?.email, refreshKey]);

    const handleOpenModal = (goal = null) => {
        if (goal) {
            setFormData({
                title: goal.title,
                category: goal.category || 'Other',
                targetAmount: String(goal.targetAmount),
                savedAmount: String(goal.savedAmount),
                deadline: goal.deadline || ''
            });
            setEditingId(goal._id);
        } else {
            setFormData({
                title: '',
                category: 'Emergency',
                targetAmount: '',
                savedAmount: '0',
                deadline: ''
            });
            setEditingId(null);
        }
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const title = formData.title.trim();
        const target = parseFloat(formData.targetAmount);
        const saved = parseFloat(formData.savedAmount || '0');

        if (!title || isNaN(target) || target <= 0 || isNaN(saved) || saved < 0) {
            toast.error('Please enter a valid title and amounts.');
            return;
        }

        const payload = {
            email: user.email,
            title,
            category: formData.category,
            targetAmount: target,
            savedAmount: saved,
            deadline: formData.deadline,
        };

        try {
            if (editingId) {
                await axiosInstance.put(`/goals/${editingId}`, payload);
                toast.success('Savings goal updated!');
            } else {
                await axiosInstance.post('/goals', {
                    ...payload,
                    createdAt: new Date().toISOString()
                });
                toast.success('Savings goal created!');
            }
            setIsModalOpen(false);
            setRefreshKey(prev => prev + 1);
        } catch {
            toast.error('Failed to save goal.');
        }
    };

    const handleDeposit = async (e) => {
        e.preventDefault();
        const amt = parseFloat(depositAmount);
        if (isNaN(amt) || amt <= 0) {
            toast.error('Please enter a valid deposit amount.');
            return;
        }

        try {
            await axiosInstance.put(`/goals/${depositGoal._id}`, {
                title: depositGoal.title,
                category: depositGoal.category,
                targetAmount: depositGoal.targetAmount,
                savedAmount: (depositGoal.savedAmount || 0) + amt,
                deadline: depositGoal.deadline || '',
                email: user.email
            });
            toast.success(`Added ${fmt(amt)} to ${depositGoal.title}!`);
            setDepositGoal(null);
            setDepositAmount('');
            setRefreshKey(prev => prev + 1);
        } catch {
            toast.error('Failed to add funds.');
        }
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Are you sure?',
            text: "This savings goal will be removed.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Yes, delete it!'
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await axiosInstance.delete(`/goals/${id}`);
                    toast.success('Savings goal deleted.');
                    setRefreshKey(prev => prev + 1);
                } catch {
                    toast.error('Failed to delete goal.');
                }
            }
        });
    };

    const totalSaved = goals.reduce((sum, g) => sum + (g.savedAmount || 0), 0);
    const totalTarget = goals.reduce((sum, g) => sum + (g.targetAmount || 0), 0);
    const completedCount = goals.filter(g => g.savedAmount >= g.targetAmount).length;

    if (loading) {
        return (
            <div className="min-h-screen bg-base-100 p-6 flex justify-center items-center">
                <span className="loading loading-spinner loading-lg text-blue-600"></span>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-base-100 px-4 py-8 lg:px-10">
            <div className="max-w-6xl mx-auto space-y-6">

                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <p className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.25em] font-extrabold bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                            Cashnivo
                        </p>
                        <h1 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-base-content mt-1">
                            Savings Goals
                        </h1>
                        <p className="text-xs sm:text-base text-base-content/70 mt-1.5">
                            Set targets, add funds, and track your financial milestones.
                        </p>
                    </div>
                    <button
                        onClick={() => handleOpenModal()}
                        className="btn bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-none shadow-md rounded-lg"
                    >
                        <Plus size={18} /> Add Goal
                    </button>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    {[
                        { label: 'Total Saved', value: fmt(totalSaved), icon: <PiggyBank size={18} className="text-white" />, bg: 'bg-linear-to-br from-blue-600 to-cyan-600' },
                        { label: 'Total Target', value: fmt(totalTarget), icon: <Target size={18} className="text-white" />, bg: 'bg-linear-to-br from-purple-600 to-pink-600' },
                        { label: 'Active Goals', value: goals.length - completedCount, icon: <TrendingUp size={18} className="text-white" />, bg: 'bg-linear-to-br from-amber-500 to-orange-600' },
                        { label: 'Completed', value: completedCount, icon: <CheckCircle2 size={18} className="text-white" />, bg: 'bg-linear-to-br from-green-600 to-teal-600' },
                    ].map((item, idx) => (
                        <div key={idx} className="card bg-base-200 dark:bg-base-200/50 border border-base-content/10 shadow-sm p-4">
                            <div className={`w-9 h-9 rounded-lg ${item.bg} flex items-center justify-center mb-3`}>
                                {item.icon}
                            </div>
                            <p className="text-[10px] sm:text-xs uppercase tracking-widest text-base-content/50 font-semibold">{item.label}</p>
                            <p className="text-lg sm:text-2xl font-bold text-base-content mt-1">{item.value}</p>
                        </div>
                    ))}
                </div>

                {/* Goals Grid */}
                {goals.length === 0 ? (
                    <div className="text-center py-16 bg-base-200 dark:bg-base-200/50 rounded-3xl border border-base-content/10">
                        <PiggyBank className="mx-auto h-16 w-16 text-base-content/30 mb-4" />
                        <h3 className="text-xl font-bold text-base-content mb-2">No Savings Goals Yet</h3>
                        <p className="text-base-content/60 mb-6 text-sm">Create your first goal to start building your savings.</p>
                        <button
                            onClick={() => handleOpenModal()}
                            className="btn btn-outline border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 rounded-lg"
                        >
                            Create First Goal
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {goals.map(goal => {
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
                                <div key={goal._id} className="card bg-base-200 dark:bg-base-200/50 border border-base-content/10 shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition-all">
                                    <div>
                                        <div className="flex justify-between items-start gap-2 mb-3">
                                            <div>
                                                <span className="text-[10px] uppercase tracking-widest font-bold px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400">
                                                    {goal.category}
                                                </span>
                                                <h3 className="text-lg font-bold text-base-content mt-2">{goal.title}</h3>
                                            </div>
                                            <div className="flex gap-1">
                                                <button onClick={() => handleOpenModal(goal)} className="btn btn-sm btn-ghost btn-square text-base-content/60 hover:text-blue-500 rounded-lg">
                                                    <Edit2 size={15} />
                                                </button>
                                                <button onClick={() => handleDelete(goal._id)} className="btn btn-sm btn-ghost btn-square text-base-content/60 hover:text-error rounded-lg">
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
                                            onClick={() => { setDepositGoal(goal); setDepositAmount(''); }}
                                            className="btn btn-sm bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-none rounded-lg"
                                        >
                                            <Plus size={14} /> Add Funds
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* Create / Edit Goal Modal */}
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                        <div className="bg-base-100 rounded-2xl w-full max-w-md p-6 shadow-xl border border-base-content/10">
                            <h3 className="text-2xl font-bold mb-5 text-base-content">
                                {editingId ? 'Edit Savings Goal' : 'New Savings Goal'}
                            </h3>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="text-sm font-semibold text-base-content block mb-1.5">Goal Title</label>
                                    <input
                                        type="text"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                        placeholder="e.g., Emergency Fund"
                                        className="input input-bordered w-full bg-base-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="text-sm font-semibold text-base-content block mb-1.5">Category</label>
                                        <select
                                            value={formData.category}
                                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                            className="select select-bordered w-full bg-base-100"
                                        >
                                            {GOAL_CATEGORIES.map(cat => (
                                                <option key={cat} value={cat}>{cat}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-sm font-semibold text-base-content block mb-1.5">Target Date</label>
                                        <input
                                            type="date"
                                            value={formData.deadline}
                                            onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                                            className="input input-bordered w-full bg-base-100"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="text-sm font-semibold text-base-content block mb-1.5">Target Amount</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            min="1"
                                            value={formData.targetAmount}
                                            onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
                                            placeholder="2000"
                                            className="input input-bordered w-full bg-base-100"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm font-semibold text-base-content block mb-1.5">Current Saved</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            value={formData.savedAmount}
                                            onChange={(e) => setFormData({ ...formData, savedAmount: e.target.value })}
                                            placeholder="0"
                                            className="input input-bordered w-full bg-base-100"
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-3 pt-2">
                                    <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-outline flex-1 rounded-lg">
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-none flex-1 rounded-lg">
                                        {editingId ? 'Save Changes' : 'Create Goal'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Add Funds Modal */}
                {depositGoal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                        <div className="bg-base-100 rounded-2xl w-full max-w-sm p-6 shadow-xl border border-base-content/10">
                            <h3 className="text-xl font-bold text-base-content mb-1">Add Funds</h3>
                            <p className="text-xs text-base-content/60 mb-4">Adding to <span className="font-semibold text-base-content">{depositGoal.title}</span></p>
                            <form onSubmit={handleDeposit} className="space-y-4">
                                <input
                                    type="number"
                                    step="0.01"
                                    min="0.01"
                                    value={depositAmount}
                                    onChange={(e) => setDepositAmount(e.target.value)}
                                    placeholder="Enter amount"
                                    className="input input-bordered w-full bg-base-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                                    autoFocus
                                    required
                                />
                                <div className="flex gap-3">
                                    <button type="button" onClick={() => setDepositGoal(null)} className="btn btn-outline flex-1 rounded-lg">
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-none flex-1 rounded-lg">
                                        Deposit
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default SavingsGoals;

import { useState, useEffect, useContext } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { AuthContext } from '../../Provider/AuthProvider';
import axiosInstance from '../../api/axiosInstance';
import { toast } from 'react-toastify';
import AddTransactionForm from './AddTransactionForm';
import VoiceQuickFill from './VoiceQuickFill';

const AddTransaction = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const initialType = searchParams.get('type') === 'income' ? 'income' : 'expense';
    const [categories, setCategories] = useState([]);
    const [budgets, setBudgets] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [loadingCategories, setLoadingCategories] = useState(true);
    const [formData, setFormData] = useState({
        type: initialType, amount: '', category: '', date: new Date().toLocaleDateString('en-CA'), description: '',
    });

    useEffect(() => {
        if (!user?.email) return;
        let active = true;
        Promise.all([
            axiosInstance.get(`/categories?email=${user.email}`),
            axiosInstance.get(`/budgets?email=${user.email}`).catch(() => ({ data: [] })),
            axiosInstance.get(`/transactions?email=${user.email}`),
        ])
            .then(([catsRes, budgetsRes, txRes]) => {
                if (!active) return;
                const data = Array.isArray(catsRes.data) ? catsRes.data : [];
                setCategories(data);
                setBudgets(Array.isArray(budgetsRes.data) ? budgetsRes.data : []);
                setTransactions(Array.isArray(txRes.data) ? txRes.data : []);
                setFormData(prev => ({ ...prev, category: prev.category || (data.find(c => c.type === prev.type)?.name || '') }));
                setLoadingCategories(false);
            })
            .catch(() => {
                if (!active) return;
                toast.error('Unable to load data.');
                setLoadingCategories(false);
            });
        return () => { active = false; };
    }, [user?.email]);

    const categoryOptions = categories.filter(c => c.type === formData.type).map(c => c.name);
    const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    const handleTypeChange = (type) => setFormData(prev => ({ ...prev, type, category: categories.find(c => c.type === type)?.name || '' }));
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.amount || !formData.category || !formData.date) return toast.error('Amount, category and date are required.');
        const amount = parseFloat(formData.amount);
        if (Number.isNaN(amount) || amount <= 0) return toast.error('Please enter a valid amount.');

        if (formData.type === 'expense') {
            const budget = budgets.find(b => b.category === formData.category);
            if (budget) {
                const now = new Date(formData.date);
                const spent = transactions
                    .filter(t => t.category === formData.category && t.type === 'expense' && new Date(t.date).getMonth() === now.getMonth() && new Date(t.date).getFullYear() === now.getFullYear())
                    .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
                if (spent + amount > budget.amount) toast.warning(`Budget Exceeded: Your fixed budget for ${formData.category} has been exceeded.`);
            }
        }

        try {
            await axiosInstance.post('/transactions', { ...formData, amount, email: user.email, createdAt: new Date().toISOString() });
            toast.success('Transaction saved successfully!');
            navigate("/dashboard/dashboardhome");
        } catch { toast.error('Unable to save transaction.'); }
    };
    if (!user) return (
        <div className="min-h-screen bg-base-100 px-4 py-8">
            <div className="max-w-3xl mx-auto rounded-3xl border border-base-content/10 bg-base-200 p-8 text-center shadow-sm">
                <h2 className="text-2xl font-semibold mb-4">Please sign in first</h2>
                <p className="text-base-content/70 mb-6">You need to log in before you can add a transaction.</p>
                <Link to="/login" className="btn bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-none rounded-lg">Go to Login</Link>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-base-100 px-4 py-6 lg:px-10">
            <div className="max-w-4xl mx-auto">
                <div className="mb-4 sm:mb-5">
                    <p className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.25em] font-extrabold text-blue-600">Cashnivo</p>
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-base-content mt-1">Add Transaction</h1>
                    <p className="text-xs sm:text-base text-base-content/70 mt-1.5">Record a new expense or income and keep your budget up to date.</p>
                </div>
                <VoiceQuickFill categories={categories} onFill={(parsed) => setFormData(prev => ({ ...prev, ...parsed }))} />
                <AddTransactionForm formData={formData} handleTypeChange={handleTypeChange} handleChange={handleChange} handleSubmit={handleSubmit} loadingCategories={loadingCategories} categoryOptions={categoryOptions} />
            </div>
        </div>
    );
};

export default AddTransaction;

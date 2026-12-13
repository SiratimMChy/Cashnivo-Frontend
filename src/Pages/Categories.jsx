import { useEffect, useState, useContext } from 'react';
import axiosInstance from '../api/axiosInstance';
import { toast } from 'react-toastify';
import { AuthContext } from '../Provider/AuthProvider';
import CategoryListCard from './components/CategoryListCard';
import CategoryAddCard from './components/CategoryAddCard';

const Categories = () => {
    const { user } = useContext(AuthContext);
    const [expenseCategories, setExpenseCategories] = useState([]);
    const [incomeCategories, setIncomeCategories] = useState([]);
    const [categoryName, setCategoryName] = useState('');
    const [activeTab, setActiveTab] = useState('expense');
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [editName, setEditName] = useState('');
    const [showAllDefaults, setShowAllDefaults] = useState({ expense: false, income: false });
    const DEFAULT_PREVIEW_COUNT = 3;
    useEffect(() => {
        const queryEmail = user?.email ? `&email=${user.email}` : '';
        Promise.all([
            axiosInstance.get(`/categories?type=expense${queryEmail}`),
            axiosInstance.get(`/categories?type=income${queryEmail}`),
        ])
            .then(([expenseRes, incomeRes]) => {
                setExpenseCategories(expenseRes.data);
                setIncomeCategories(incomeRes.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [user?.email]);

    const currentCategories = activeTab === 'expense' ? expenseCategories : incomeCategories;
    const setCurrentCategories = activeTab === 'expense' ? setExpenseCategories : setIncomeCategories;
    const defaultCategories = currentCategories.filter(c => c.isDefault);
    const userCategories = currentCategories.filter(c => !c.isDefault);
    const visibleDefaults = showAllDefaults[activeTab] ? defaultCategories : defaultCategories.slice(0, DEFAULT_PREVIEW_COUNT);

    const handleAddCategory = (e) => {
        e.preventDefault();
        if (!user?.email) return toast.error('Login first to add categories');
        const name = categoryName.trim();
        if (!name) return;
        if (currentCategories.find(c => c.name.toLowerCase() === name.toLowerCase())) {
            toast.error('Category already exists!');
            return setCategoryName('');
        }
        const newCategory = { name, type: activeTab, email: user.email, createdAt: new Date(), isDefault: false };
        axiosInstance.post('/categories', newCategory)
            .then(res => { setCurrentCategories(prev => [...prev, { ...newCategory, _id: res.data.insertedId }]); toast.success('Category added successfully!'); setCategoryName(''); })
            .catch(() => toast.error('Failed to add category'));
    };

    const handleSaveEdit = (id) => {
        const name = editName.trim();
        if (!name) return;
        axiosInstance.put(`/categories/${id}`, { name })
            .then(() => { setCurrentCategories(prev => prev.map(c => c._id === id ? { ...c, name } : c)); toast.success('Category updated successfully!'); setEditingId(null); setEditName(''); })
            .catch(() => toast.error('Failed to update category'));
    };

    const handleRemoveCategory = (item) => {
        axiosInstance.delete(`/categories/${item._id}`)
            .then(() => { setCurrentCategories(prev => prev.filter(c => c._id !== item._id)); toast.success('Category deleted successfully!'); })
            .catch(() => toast.error('Failed to delete category'));
    };

    const handleTabSwitch = (tab) => { setActiveTab(tab); setEditingId(null); setEditName(''); setCategoryName(''); };

    if (loading) return <div className="flex justify-center items-center min-h-screen"><span className="loading loading-spinner loading-lg"></span></div>;

    return (
        <div className="min-h-screen bg-base-100 px-4 py-8 lg:px-10 overflow-x-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="mb-6 sm:mb-8">
                    <p className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.25em] font-extrabold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Cashnivo</p>
                    <h1 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-base-content mt-1">Manage Categories</h1>
                    <p className="mt-1.5 sm:mt-2 text-xs sm:text-base text-base-content/70 max-w-2xl">Add, edit, and delete categories so your expense tracker stays organised.</p>
                </div>

                <div className="flex gap-2 mb-6">
                    {['expense', 'income'].map(tab => (
                        <button key={tab} onClick={() => handleTabSwitch(tab)} className={`px-5 py-2 rounded-lg text-sm font-semibold border transition-all duration-200 capitalize ${activeTab === tab ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-transparent shadow' : 'bg-base-200 text-base-content/70 border-base-content/10 hover:border-blue-400'}`}>
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
                    <CategoryAddCard activeTab={activeTab} categoryName={categoryName} setCategoryName={setCategoryName} onSubmit={handleAddCategory} user={user} />
                    <CategoryListCard activeTab={activeTab} visibleDefaults={visibleDefaults} defaultCategories={defaultCategories} showAllDefaults={showAllDefaults} setShowAllDefaults={setShowAllDefaults} previewCount={DEFAULT_PREVIEW_COUNT} userCategories={userCategories} editingId={editingId} editName={editName} setEditName={setEditName} handleEditCategory={(item) => { setEditingId(item._id); setEditName(item.name); }} handleSaveEdit={handleSaveEdit} handleCancelEdit={() => { setEditingId(null); setEditName(''); }} handleRemoveCategory={handleRemoveCategory} />
                </div>
            </div>
        </div>
    );
};

export default Categories;

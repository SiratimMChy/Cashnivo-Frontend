const BudgetModal = ({ editingId, formData, setFormData, expenseCategories, onSubmit, onClose }) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-base-100 rounded-2xl w-full max-w-md p-6 shadow-xl border border-base-content/10">
                <h3 className="text-2xl font-bold mb-6 text-base-content">{editingId ? 'Edit Budget' : 'Add New Budget'}</h3>
                <form onSubmit={onSubmit} className="space-y-4">
                    <div className="form-control">
                        <label className="label"><span className="label-text font-semibold text-base-content/80">Category</span></label>
                        <select
                            className="select select-bordered w-full bg-base-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            required
                            disabled={editingId !== null}
                        >
                            <option value="" disabled>Select a category</option>
                            {expenseCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>

                    <div className="form-control">
                        <label className="label"><span className="label-text font-semibold text-base-content/80">Monthly Limit</span></label>
                        <input
                            type="number"
                            step="0.01"
                            min="1"
                            className="input input-bordered w-full bg-base-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                            value={formData.amount}
                            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                            placeholder="e.g. 300"
                            required
                        />
                    </div>

                    <div className="flex gap-3 mt-8">
                        <button type="button" onClick={onClose} className="btn btn-outline flex-1 border-base-content/20 text-base-content/70 hover:bg-base-content/10 hover:text-base-content rounded-lg">
                            Cancel
                        </button>
                        <button type="submit" className="btn flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-none shadow-md rounded-lg">
                            {editingId ? 'Update' : 'Save'} Budget
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BudgetModal;

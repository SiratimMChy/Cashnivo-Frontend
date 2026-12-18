import { Link } from 'react-router';
import { Save } from 'lucide-react';

const AddTransactionForm = ({ formData, handleTypeChange, handleChange, handleSubmit, loadingCategories, categoryOptions }) => {
    return (
        <div className="card bg-base-200 border border-base-content/10 shadow-sm p-4 sm:p-5">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div>
                    <label className="block text-xs sm:text-sm font-medium text-base-content/70 mb-2">Transaction Type</label>
                    <div className="flex rounded-xl border border-base-300 bg-base-100 p-1">
                        {['expense', 'income'].map(type => (
                            <button
                                key={type}
                                type="button"
                                onClick={() => handleTypeChange(type)}
                                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition capitalize ${formData.type === type ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-sm' : 'text-base-content/70 hover:text-base-content'}`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <label className="flex flex-col gap-2">
                        <span className="font-semibold text-base-content">Amount</span>
                        <input type="number" name="amount" step="0.01" min="0" value={formData.amount} onChange={handleChange} placeholder="0.00" className="input input-bordered w-full bg-base-100 focus:ring-2 focus:ring-blue-600 focus:border-transparent" required />
                    </label>
                    <label className="flex flex-col gap-2">
                        <span className="font-semibold text-base-content">Date</span>
                        <input type="date" name="date" value={formData.date} onChange={handleChange} className="input input-bordered w-full bg-base-100 focus:ring-2 focus:ring-blue-600 focus:border-transparent" required />
                    </label>
                </div>

                <label className="flex flex-col gap-2">
                    <span className="font-semibold text-base-content">Category</span>
                    <select name="category" value={formData.category} onChange={handleChange} className="select select-bordered w-full bg-base-100 focus:ring-2 focus:ring-blue-600 focus:border-transparent" disabled={loadingCategories || categoryOptions.length === 0} required>
                        {loadingCategories ? (
                            <option>Loading categories...</option>
                        ) : categoryOptions.length === 0 ? (
                            <option>No categories available</option>
                        ) : (
                            categoryOptions.map(cat => <option key={cat} value={cat}>{cat}</option>)
                        )}
                    </select>
                </label>

                <label className="flex flex-col gap-1.5">
                    <span className="text-sm font-semibold text-base-content">Description</span>
                    <textarea name="description" value={formData.description} onChange={handleChange} rows="2" placeholder="Optional notes for this transaction" className="textarea textarea-bordered w-full bg-base-100 focus:ring-2 focus:ring-blue-600 focus:border-transparent" />
                </label>

                <div className="pt-3 border-t border-base-300/50 flex flex-col gap-3 sm:flex-row sm:justify-end">
                    <Link to="/dashboard/dashboardhome" className="btn btn-outline w-full sm:w-auto rounded-lg">Cancel</Link>
                    <button type="submit" className="btn w-full sm:w-auto bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-none rounded-lg">
                        <Save size={16} className="mr-2" />
                        Save Transaction
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddTransactionForm;

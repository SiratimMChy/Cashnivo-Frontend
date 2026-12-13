import { X } from 'lucide-react';

const EditTransactionModal = ({ editingTx, categoryOptions, saving, onChange, onSave }) => {
    const closeModal = () => document.getElementById('edit_modal').close();

    return (
        <dialog id="edit_modal" className="modal modal-bottom sm:modal-middle">
            <div className="modal-box bg-base-100 dark:bg-base-100/50 border border-base-content/10 dark:border-base-content/20 p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold text-base-content">Edit Transaction</h3>
                    <button onClick={closeModal} className="p-1.5 hover:bg-base-200 rounded-lg transition-colors">
                        <X size={18} className="text-base-content/50" />
                    </button>
                </div>

                {editingTx && (
                    <div className="space-y-4">
                        <div>
                            <p className="text-sm font-semibold text-base-content mb-2">Type</p>
                            <div className="flex rounded-xl border border-base-300 bg-base-200 p-1">
                                {['expense', 'income'].map(type => (
                                    <button key={type} type="button" onClick={() => onChange({ target: { name: 'type', value: type } })} className={`flex-1 py-2 text-sm font-semibold rounded-lg transition capitalize ${editingTx.type === type ? 'bg-linear-to-r from-blue-600 to-cyan-600 text-white shadow-sm' : 'text-base-content/60'}`}>
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="text-sm font-semibold text-base-content block mb-1.5">Amount</label>
                                <input name="amount" type="number" step="0.01" min="0" value={editingTx.amount} onChange={onChange} className="input input-bordered bg-base-100 w-full focus:outline-none focus:ring-2 focus:ring-blue-600" />
                            </div>
                            <div>
                                <label className="text-sm font-semibold text-base-content block mb-1.5">Date</label>
                                <input name="date" type="date" value={editingTx.date?.split('T')[0] || editingTx.date} onChange={onChange} className="input input-bordered bg-base-100 w-full focus:outline-none focus:ring-2 focus:ring-blue-600" />
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-base-content block mb-1.5">Category</label>
                            <select name="category" value={editingTx.category || ''} onChange={onChange} className="select select-bordered w-full bg-base-100 focus:outline-none focus:ring-2 focus:ring-blue-600">
                                <option value="" disabled>Select Category</option>
                                {categoryOptions.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                            </select>
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-base-content block mb-1.5">Description</label>
                            <textarea name="description" value={editingTx.description || ''} onChange={onChange} rows={3} placeholder="Optional notes" className="textarea textarea-bordered bg-base-100 w-full resize-none focus:outline-none focus:ring-2 focus:ring-blue-600" />
                        </div>

                        <div className="flex gap-3 pt-2">
                            <button onClick={closeModal} className="btn btn-outline flex-1 rounded-lg">Cancel</button>
                            <button onClick={onSave} disabled={saving} className="btn bg-linear-to-r from-blue-600 to-cyan-600 text-white border-none flex-1 rounded-lg">
                                {saving ? <span className="loading loading-spinner loading-sm"></span> : 'Save Changes'}
                            </button>
                        </div>
                    </div>
                )}
            </div>
            <form method="dialog" className="modal-backdrop"><button>close</button></form>
        </dialog>
    );
};

export default EditTransactionModal;

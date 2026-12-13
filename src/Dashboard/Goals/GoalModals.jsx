const GOAL_CATEGORIES = ['Emergency', 'Travel', 'Gadget', 'Education', 'Home', 'Other'];

export const GoalFormModal = ({ editingId, formData, setFormData, onSubmit, onClose }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <div className="bg-base-100 rounded-2xl w-full max-w-md p-6 shadow-xl border border-base-content/10">
            <h3 className="text-2xl font-bold mb-5 text-base-content">{editingId ? 'Edit Savings Goal' : 'New Savings Goal'}</h3>
            <form onSubmit={onSubmit} className="space-y-4">
                <div>
                    <label className="text-sm font-semibold text-base-content block mb-1.5">Goal Title</label>
                    <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="e.g., Emergency Fund" className="input input-bordered w-full bg-base-100 focus:outline-none focus:ring-2 focus:ring-blue-600" required />
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="text-sm font-semibold text-base-content block mb-1.5">Category</label>
                        <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="select select-bordered w-full bg-base-100">
                            {GOAL_CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="text-sm font-semibold text-base-content block mb-1.5">Target Date</label>
                        <input type="date" value={formData.deadline} onChange={(e) => setFormData({ ...formData, deadline: e.target.value })} className="input input-bordered w-full bg-base-100" />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="text-sm font-semibold text-base-content block mb-1.5">Target Amount</label>
                        <input type="number" step="0.01" min="1" value={formData.targetAmount} onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })} placeholder="2000" className="input input-bordered w-full bg-base-100" required />
                    </div>
                    <div>
                        <label className="text-sm font-semibold text-base-content block mb-1.5">Current Saved</label>
                        <input type="number" step="0.01" min="0" value={formData.savedAmount} onChange={(e) => setFormData({ ...formData, savedAmount: e.target.value })} placeholder="0" className="input input-bordered w-full bg-base-100" />
                    </div>
                </div>
                <div className="flex gap-3 pt-2">
                    <button type="button" onClick={onClose} className="btn btn-outline flex-1 rounded-lg">Cancel</button>
                    <button type="submit" className="btn bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-none flex-1 rounded-lg">{editingId ? 'Save Changes' : 'Create Goal'}</button>
                </div>
            </form>
        </div>
    </div>
);

export const DepositModal = ({ depositGoal, depositAmount, setDepositAmount, onSubmit, onClose }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <div className="bg-base-100 rounded-2xl w-full max-w-sm p-6 shadow-xl border border-base-content/10">
            <h3 className="text-xl font-bold text-base-content mb-1">Add Funds</h3>
            <p className="text-xs text-base-content/60 mb-4">Adding to <span className="font-semibold text-base-content">{depositGoal.title}</span></p>
            <form onSubmit={onSubmit} className="space-y-4">
                <input type="number" step="0.01" min="0.01" value={depositAmount} onChange={(e) => setDepositAmount(e.target.value)} placeholder="Enter amount" className="input input-bordered w-full bg-base-100 focus:outline-none focus:ring-2 focus:ring-blue-600" autoFocus required />
                <div className="flex gap-3">
                    <button type="button" onClick={onClose} className="btn btn-outline flex-1 rounded-lg">Cancel</button>
                    <button type="submit" className="btn bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-none flex-1 rounded-lg">Deposit</button>
                </div>
            </form>
        </div>
    </div>
);

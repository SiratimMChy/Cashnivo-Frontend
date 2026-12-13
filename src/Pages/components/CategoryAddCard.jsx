const CategoryAddCard = ({ activeTab, categoryName, setCategoryName, onSubmit, user }) => (
    <div className="card bg-base-200 border border-base-content/10 shadow-sm p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-bold mb-1">Add new category</h2>
        <p className="text-xs sm:text-sm text-base-content/60 mb-4">
            Adding to <span className="font-medium capitalize text-base-content/80">{activeTab}</span> categories
        </p>
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
            <input
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                placeholder={activeTab === 'expense' ? 'Example: Groceries' : 'Example: Freelance'}
                className="input input-bordered w-full bg-base-100 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                disabled={!user}
            />
            <button
                type="submit"
                disabled={!user}
                className={`btn bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-none hover:scale-[1.01] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 rounded-lg ${!user ? 'opacity-60 cursor-not-allowed' : ''}`}
            >
                Add Category
            </button>
            {!user && <p className="text-xs text-base-content/50">Login to add custom categories.</p>}
        </form>
    </div>
);

export default CategoryAddCard;

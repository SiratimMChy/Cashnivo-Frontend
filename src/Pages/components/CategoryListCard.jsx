import { FiTrash2 } from 'react-icons/fi';
import { FaRegEdit } from 'react-icons/fa';

const CategoryListCard = ({
    activeTab, visibleDefaults, defaultCategories, showAllDefaults, setShowAllDefaults,
    previewCount, userCategories, editingId, editName, setEditName,
    handleEditCategory, handleSaveEdit, handleCancelEdit, handleRemoveCategory
}) => {
    return (
        <div className="card bg-base-200 border border-base-content/10 shadow-sm p-4 sm:p-6">
            <div className="mb-4">
                <h2 className="text-lg sm:text-xl font-bold capitalize">{activeTab} categories</h2>
                <p className="text-xs sm:text-sm text-base-content/70">Edit or remove any category you no longer need.</p>
            </div>

            <div className="mb-4">
                <p className="text-xs uppercase tracking-widest text-base-content/40 font-bold mb-2">System defaults</p>
                <div className="space-y-2">
                    {visibleDefaults.map((item) => (
                        <div key={item._id} className="flex items-center justify-between gap-3 rounded-2xl border border-base-content/10 bg-base-100 px-4 py-3">
                            <div>
                                <span className="font-medium">{item.name}</span>
                                <p className="text-xs text-gray-400">System category</p>
                            </div>
                        </div>
                    ))}
                </div>
                {defaultCategories.length > previewCount && (
                    <button onClick={() => setShowAllDefaults(prev => ({ ...prev, [activeTab]: !prev[activeTab] }))} className="mt-2 text-xs text-blue-500 hover:text-blue-700 transition-colors">
                        {showAllDefaults[activeTab] ? 'Show less' : `+ ${defaultCategories.length - previewCount} more system categories`}
                    </button>
                )}
            </div>

            {userCategories.length > 0 ? (
                <div>
                    <p className="text-xs uppercase tracking-widest text-base-content/40 font-bold mb-2">Your categories</p>
                    <div className="space-y-2">
                        {userCategories.map((item) => (
                            <div key={item._id} className="flex items-center justify-between gap-3 rounded-2xl border border-base-content/10 bg-base-100 px-4 py-3">
                                {editingId === item._id ? (
                                    <div className="flex items-center gap-2 flex-1">
                                        <input value={editName} onChange={(e) => setEditName(e.target.value)} className="input input-bordered flex-1 bg-base-100 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent" />
                                        <button onClick={() => handleSaveEdit(item._id)} className="btn btn-sm bg-green-600 border-none hover:bg-green-700 text-white rounded-lg">Save</button>
                                        <button onClick={handleCancelEdit} className="btn btn-sm bg-red-600 border-none hover:bg-red-700 text-white rounded-lg">Cancel</button>
                                    </div>
                                ) : (
                                    <>
                                        <span className="font-medium">{item.name}</span>
                                        <div className="flex gap-2">
                                            <button type="button" onClick={() => handleEditCategory(item)} className="btn btn-sm bg-blue-600 border-none text-white hover:bg-blue-700 rounded-lg"><FaRegEdit className="h-4 w-4" /></button>
                                            <button type="button" onClick={() => handleRemoveCategory(item)} className="btn btn-sm bg-red-500 border-none text-white hover:bg-red-600 rounded-lg"><FiTrash2 className="h-4 w-4" /></button>
                                        </div>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <p className="text-sm text-base-content/40 text-center py-4">No custom {activeTab} categories yet.</p>
            )}
        </div>
    );
};

export default CategoryListCard;

const ProfileEditForm = ({ name, setName, email, handlePhotoChange, handleSubmit, saving, onCancel }) => {
    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="form-control">
                <label className="label">
                    <span className="label-text font-semibold">Name</span>
                </label>
                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input input-bordered w-full bg-base-100 focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="Your name"
                    required
                />
            </div>

            <div className="form-control">
                <label className="label">
                    <span className="label-text font-semibold">Email</span>
                </label>
                <input
                    value={email || ""}
                    disabled
                    className="input input-bordered w-full bg-base-100 cursor-not-allowed opacity-70"
                />
            </div>

            <div className="form-control">
                <label className="label">
                    <span className="label-text font-semibold">Profile Photo</span>
                </label>
                <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="file-input file-input-bordered w-full bg-base-100"
                />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-3">
                <button
                    type="submit"
                    disabled={saving}
                    className="btn bg-linear-to-r from-blue-600 to-cyan-600 text-white w-full sm:w-auto border-none rounded-lg"
                >
                    {saving ? "Saving..." : "Save"}
                </button>
                <button
                    type="button"
                    onClick={onCancel}
                    className="btn btn-outline w-full sm:w-auto rounded-lg"
                >
                    Cancel
                </button>
            </div>
        </form>
    );
};

export default ProfileEditForm;

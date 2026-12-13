import { useContext, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { updateProfile } from "firebase/auth";
import auth from "../firebase/firebase.config";
import { toast } from "react-toastify";
import axios from "axios";
import axiosInstance from "../api/axiosInstance";
import { CURRENCIES } from "../utils/formatCurrency";

const Profile = () => {
  const { user, setUser, currency, setCurrency } = useContext(AuthContext);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.displayName || "");
  const [photoFile, setPhotoFile] = useState(null);
  const [saving, setSaving] = useState(false);

  const handlePhotoChange = (e) => {
    setPhotoFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;

    setSaving(true);

    let updatedPhotoURL = user.photoURL;

    if (photoFile) {
      const formData = new FormData();
      formData.append("image", photoFile);

      try {
        const res = await axios.post(
          `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`,
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );
        updatedPhotoURL = res.data.data.display_url;
      } catch {
        toast.error("Photo upload failed. Try again.");
        setSaving(false);
        return;
      }
    }

    try {
      await updateProfile(auth.currentUser, {
        displayName: name,
        photoURL: updatedPhotoURL,
      });

      const updatedUser = {
        ...user,
        displayName: name,
        photoURL: updatedPhotoURL,
      };
      await axiosInstance.put(`/users/${user.email}`, {
        displayName: name,
        photoURL: updatedPhotoURL,
      });

      setUser(updatedUser);
      toast.success("Profile updated successfully!");
      setEditing(false);
      setPhotoFile(null);
    } catch (error) {
      // console.error(error);
      toast.error("Unable to update profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100 p-2">
      <div className="bg-base-200 border-2 border-base-300 rounded-lg p-4 sm:p-6 w-full max-w-xl">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="avatar">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full ring ring-red-500 ring-offset-base-100 ring-offset-2 overflow-hidden">
                <img 
                  src={user?.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.displayName || 'User')}&background=0284c7&color=fff`} 
                  alt="User avatar" 
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.displayName || 'User')}&background=0284c7&color=fff`;
                  }}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-base-content">{user?.displayName || "User"}</h2>
              <p className="text-xs sm:text-sm text-base-content/70">{user?.email || "no-email@example.com"}</p>
            </div>
          </div>

          {editing ? (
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
                  value={user?.email || ""}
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
                  onClick={() => setEditing(false)}
                  className="btn btn-outline w-full sm:w-auto rounded-lg"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              <button
                onClick={() => setEditing(true)}
                className="btn bg-linear-to-r from-blue-600 to-cyan-600 text-white w-full border-none rounded-lg"
              >
                Edit Profile
              </button>

              <div className="pt-4 border-t border-base-content/10">
                <p className="text-xs uppercase tracking-widest text-base-content/50 font-bold mb-3">
                  Preferences
                </p>
                <div className="flex items-center justify-between gap-4 bg-base-100 border border-base-content/10 rounded-lg p-3.5">
                  <div>
                    <p className="text-sm font-semibold text-base-content">Display Currency</p>
                    <p className="text-xs text-base-content/60">Used across dashboard, charts & exports</p>
                  </div>
                  <select
                    value={currency}
                    onChange={(e) => {
                      setCurrency(e.target.value);
                      toast.success(`Currency updated to ${e.target.value}`);
                    }}
                    className="select select-sm select-bordered bg-base-200 text-base-content font-semibold focus:outline-none focus:border-blue-500"
                    aria-label="Display currency"
                  >
                    {CURRENCIES.map(c => (
                      <option key={c.code} value={c.code}>{c.label}</option>
                    ))}
                  </select>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;

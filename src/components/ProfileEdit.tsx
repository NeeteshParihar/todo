import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../Features/store";
import { loginSuccess } from "../Features/loginSlice";
import updateUser from "../services/updateUser";
import { User, Calendar, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";

// Helper to format date into YYYY-MM-DD for input element
const formatDateForInput = (dateStr: any) => {
  if (!dateStr) return "";
  try {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return "";
    return date.toISOString().split("T")[0];
  } catch {
    return "";
  }
};

export default function ProfileEdit() {

  const dispatch = useDispatch();

  const user = useSelector((state: RootState) => state.auth.user);
  const setUser = (updatedUser : any) =>{
     dispatch(loginSuccess({ user: updatedUser }));
  }


  // Initialize modified user state with user as default values
  const [modifiedUser, setModifiedUser] = useState({
    username: user?.username || "",
    dob: user?.dob ? formatDateForInput(user.dob) : "",
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  // Disable save button when user and modified user are same and not changed
  const isUnchanged =
    modifiedUser.username.trim() === (user?.username || "") &&
    modifiedUser.dob === (user?.dob ? formatDateForInput(user.dob) : "");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setModifiedUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();
    if (isUnchanged) return;

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await updateUser(modifiedUser);
      const updatedUser = response?.data?.user;

      if (updatedUser) {       
        setUser(updatedUser);        
        setSuccess(true);
        setTimeout(() => setSuccess(false), 2000);
      }
      setLoading(false);
    } catch (err: any) {
      const errMsg =
        err?.response?.data?.message ||
        err.message ||
        "An error occurred while updating profile";
      
      setError(errMsg);
      setLoading(false);

      // Display the error and use setTimeout for 500ms to make it null again
      setTimeout(() => {
        setError(null);
      }, 2000);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl border border-gray-100 shadow-sm p-8 mt-4 transition-all">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 tracking-tight">Edit Profile Data</h3>
        <p className="text-sm text-gray-500 mt-1">
          Update your username and date of birth details below.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Error Alert */}
        {error && (
          <div className="flex items-center gap-2 bg-red-50 text-red-700 p-3 rounded-lg border border-red-100 animate-pulse text-sm">
            <AlertCircle size={18} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Success Alert */}
        {success && (
          <div className="flex items-center gap-2 bg-green-50 text-green-700 p-3 rounded-lg border border-green-100 text-sm">
            <CheckCircle2 size={18} className="shrink-0" />
            <span>Profile updated successfully!</span>
          </div>
        )}

        {/* Username Field */}
        <div className="space-y-2">
          <label htmlFor="username" className="text-sm font-semibold text-gray-700 block">
            Username
          </label>
          <div className="relative rounded-lg shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              <User size={18} />
            </div>
            <input
              type="text"
              name="username"
              id="username"
              required
              minLength={2}
              value={modifiedUser.username}
              onChange={handleChange}
              placeholder="Enter your username"
              className="block w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all text-gray-900 placeholder-gray-400 sm:text-sm"
            />
          </div>
        </div>

        {/* Date of Birth Field */}
        <div className="space-y-2">
          <label htmlFor="dob" className="text-sm font-semibold text-gray-700 block">
            Date of Birth
          </label>
          <div className="relative rounded-lg shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              <Calendar size={18} />
            </div>
            <input
              type="date"
              name="dob"
              id="dob"
              required
              value={modifiedUser.dob}
              onChange={handleChange}
              max={new Date().toISOString().split("T")[0]}
              className="block w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all text-gray-900 sm:text-sm"
            />
          </div>
        </div>

        {/* Save Changes Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isUnchanged || loading}
            className={`w-full py-3 px-4 rounded-lg font-semibold text-sm shadow-sm flex items-center justify-center gap-2 transition-all ${
              isUnchanged || loading
                ? "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200"
                : "bg-black text-white hover:bg-gray-800 active:scale-[0.99] cursor-pointer"
            }`}
            title={isUnchanged ? "Please  Edit!" : ""}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                Saving Changes...
              </>
            ) : (
              "Save Changes"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

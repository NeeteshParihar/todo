import React from 'react';
import { Pencil } from 'lucide-react';

interface DisplayProfileProps {
  user: any;
  loading: boolean;
  error: string | null;
  setToggleEdit: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function DisplayProfile({ user, loading, error, setToggleEdit }: DisplayProfileProps) {
  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-64 gap-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
        <p className="text-gray-500">Loading user profile...</p>
      </div>
    );
  }

  
  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-red-500 font-semibold">{error}</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500">No profile data available.</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl overflow-hidden border border-gray-100 transition-all">
      {/* Header Banner */}
      <div className="h-32 bg-black w-full"></div>
      
      <div className="px-8  flex flex-col items-center -top-16 relative">
        {/* Avatar */}
        <div className="w-32 h-32 bg-white p-2 rounded-full mb-4 relative group">
          <div className="w-full h-full bg-gradient-to-tr from-gray-200 to-gray-300 rounded-full flex items-center justify-center text-4xl font-bold text-gray-700 overflow-hidden">
            {user.avatar ? (
              <img src={user.avatar} alt={user.username} className="w-full h-full object-cover" />
            ) : (
              user.username?.charAt(0).toUpperCase() || "?"
            )}
          </div>
          <button 
            onClick={() => setToggleEdit(prev => !prev)}
            className="absolute bottom-0 right-0 bg-black text-white p-2.5 rounded-full shadow-md hover:bg-gray-800 transition-colors z-10"
            title="Edit Profile"
          >
            <Pencil size={16} />
          </button>
        </div>
        
        {/* User Info */}
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">{user.username}</h2>
        <p className="text-gray-500 font-medium mt-1 mb-8">{user.email}</p>

       
      </div>
    </div>
  );
}

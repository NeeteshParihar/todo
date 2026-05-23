import { X } from "lucide-react";
import type { EditableFieldType } from "../pages/Profile";

interface ProfileManagerProps {
  setToggleEdit: (val: boolean) => void;
  setEditableField: (val: EditableFieldType) => void;
  editableField: EditableFieldType;
}

export default function ProfileManager({ setToggleEdit, setEditableField, editableField }: ProfileManagerProps) {
  return (
    <div className="w-full max-w-2xl gap-5 mx-auto flex  items-center justify-center ">
      <div className="flex gap-4" >
        <button 
          onClick={() => setEditableField("personalData")}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
            editableField === "personalData" ? "bg-black text-white shadow-sm" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          Profile
        </button>
        <button 
          onClick={() => setEditableField("password")}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
            editableField === "password" ? "bg-black text-white shadow-sm" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          Password
        </button>
      </div>
      <button 
        onClick={() => setToggleEdit(false)}
        className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors flex items-center justify-center"
        aria-label="Close edits"
        title="hide edits"
      >
        <X size={20} />
      </button>
    </div>
  );
}

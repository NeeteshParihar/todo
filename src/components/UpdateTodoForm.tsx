import { useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { useUpdateTodo } from "../context/UpdateTodoContext";
import type { ITodo } from "../types/todo";

const UpdateTodoForm = ({
  originalTodo,
  setEditMode,
}: {
  originalTodo: ITodo;
  setEditMode: (value: boolean) => void;
}) => {
  // use the context from the above tree
  const {
    title,
    setTitle,
    date,
    setDate,
    time,
    setTime,
    isCompleted,
    setIsCompleted,
    handleUpdate,
  } = useUpdateTodo();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean | null>(null);

  const temp = { ...originalTodo, title: title.trim(), date: new Date(`${date}:${time}`).toISOString(), isCompleted: isCompleted};
  const isTodoChanged = JSON.stringify(temp) !== JSON.stringify( originalTodo );

 
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const updatesInTodo: {
        title?: string;
        date?: string;
        time?: string;
        isCompleted?: boolean;
      } = {};

      if (title != originalTodo.title) updatesInTodo.title = title;
      if (isCompleted != originalTodo.isCompleted)
        updatesInTodo.isCompleted = isCompleted;
      if (
        new Date(originalTodo.date).toISOString() !=
        new Date(`${date}:${time}`).toISOString()
      )
        ((updatesInTodo.date = date), (updatesInTodo.time = time));
      await handleUpdate(updatesInTodo, originalTodo);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(null);
        setEditMode(false);
      }, 1500);
    } catch (err: any) {
      setError(err?.response?.data?.message || err.message);
      setSuccess(false);
      setTimeout(() => setSuccess(null), 3000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form
        onSubmit={onSubmit}
        className={`bg-white border border-gray-200 p-6 rounded-lg shadow-sm relative transition-opacity duration-200 ${
          loading ? "opacity-50 pointer-events-none" : ""
        }`}
      >
        {loading && (
          <div className="absolute top-0 left-0 w-full h-1 bg-gray-100 overflow-hidden rounded-t-lg">
            <div
              className="h-full bg-black"
              style={{
                width: "50%",
                animation: "indeterminate 1.5s infinite linear",
              }}
            />
            <style>{`
              @keyframes indeterminate {
                0% { transform: translateX(-100%); }
                100% { transform: translateX(200%); }
              }
            `}</style>
          </div>
        )}

        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold text-lg">Update Task</h2>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {/* Input Field: Title */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Title</label>
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to be done?"
              className="border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-black outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Input Field: Date */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Date</label>
              <input
                required
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-black outline-none"
              />
            </div>
            {/* Input Field: Time */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Time</label>
              <input
                required
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-black outline-none"
              />
            </div>
          </div>

          {/* Toggle: Is Completed */}
          <div className="flex items-center gap-2 mt-2">
            <input
              type="checkbox"
              id="isCompleted"
              checked={isCompleted}
              onChange={(e) => setIsCompleted(e.target.checked)}
              className="w-4 h-4 text-black border-gray-300 rounded focus:ring-black"
            />
            <label
              htmlFor="isCompleted"
              className="text-sm font-medium text-gray-700"
            >
              Mark as completed
            </label>
          </div>
        </div>

        {/* Form Actions */}
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setEditMode(false)}
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-black"
          >
            Cancel
          </button>
          <button
            disabled={loading || !isTodoChanged }
            type="submit"
            className={`bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition-colors font-semibold ${!isTodoChanged? "bg-black/80 cursor-not-allowed": ""}`}
          >
            { isTodoChanged? "Save Changes": "Make change first"}
          </button>
        </div>
      </form>
      {error && (
        <p className="text-red-500 text-sm mt-2 text-center">{error}</p>
      )}
      {success != null && (
        <div
          className={`fixed bottom-4 left-1/2 -translate-x-1/2 w-auto p-3 rounded-lg flex items-center justify-center gap-2 text-sm font-medium shadow-md z-50 ${
            success
              ? "bg-green-50 text-green-700 border border-green-100"
              : "bg-red-50 text-red-700 border border-red-100"
          }`}
        >
          {success ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <span>{success ? "Update Success" : "Update Failed"}</span>
        </div>
      )}
    </>
  );
};

export default UpdateTodoForm;

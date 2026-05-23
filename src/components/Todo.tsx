import type { ITodo } from "../types/todo";

import { deleteTodoService } from "../services/todo";
import { Pencil, Trash2, AlertCircle } from "lucide-react";
import { useContext, useState, useEffect, useRef } from "react";

// import the contexts
import { AllTodoPageContext } from "../context/AllTodoPageContext";
import { TodoPageContext } from "../context/TodoPageContext";

import UpdateTodo from "./UpdateTodo";

interface TodoParams extends ITodo {
  displayOption: "time" | "date";
}

const Todo = ({
  _id,
  user,
  title,
  isCompleted,
  date,
  displayOption,
}: TodoParams) => {
  const [processing, setProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [editMode, setEditMode] = useState<boolean>(false);

  const ctx = useContext(TodoPageContext) || useContext(AllTodoPageContext);

  if (!ctx) return null; // Should not happen

  const { handleDelete: contextDelete, handleUpdate } = ctx;

  const onLocalDelete = async () => {
    setProcessing(true);
    setError(null);
    try {
      const res = await contextDelete(_id, date);
    } catch (err: any) {
      setError(err?.response?.data?.message || err.message);
      console.error(err);
    } finally {
      setProcessing(false);
    }
  };

  const UpdateTimerId = useRef<number | null>(null);

  const handleTodoUpdate = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    const status = e.target.checked;
    const originalTodo = { _id, user, title, isCompleted, date };
    setProcessing(true);
    setError(null);
    if (UpdateTimerId.current) clearTimeout(UpdateTimerId.current);
    UpdateTimerId.current = setTimeout(async () => {
      try {
        console.log("printing the status : ",status);
        const res = await handleUpdate(
          { isCompleted: status },
          originalTodo,
        );
        console.log("printing the result");
        console.log(res);
      } catch (err: any) {
        setError(err?.response?.data?.message || err.message);
        console.error(err);
      } finally {
        setProcessing(false);
      }
    }, 100);
  };

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const currentDate = new Date();
  const todoDate = new Date(date);
  const isPastDue = todoDate < currentDate;

  let bgClass = "";
  let textClass = "";

  if (isCompleted) {
    bgClass = "bg-green-50 hover:bg-green-100 border-green-100";
    textClass = "text-green-900 line-through decoration-green-900";
  } else if (isPastDue) {
    bgClass = "bg-red-50 hover:bg-red-100 border-red-100";
    textClass = "text-red-900 line-through decoration-red-900";
  } else {
    bgClass = "bg-yellow-50 hover:bg-yellow-100 border-yellow-100";
    textClass = "text-yellow-900";
  }

  return (
    <>
      <div
        className={`flex items-center relative justify-between gap-4 p-4 border-b transition-all group ${bgClass} ${
          processing 
            ? "opacity-50 pointer-events-none"
            : ""
        }`}
        title={ isCompleted? "completed Todo": isPastDue? "skipped Todo": "pending Todo"}
      >
        <div className="flex items-center gap-4" >
          <input
            type="checkbox"
            checked={isCompleted}
            onChange={handleTodoUpdate}
            className="w-5 h-5 accent-black"
          />
          <div>
            <h3
              className={`font-medium ${textClass}`}
            >
              {title}
            </h3>
            <p className="text-xs text-gray-500">
              {displayOption === "time"
                ? new Date(date).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : new Date(date).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity" >
          <button
            onClick={() => setEditMode((prev) => !prev)}
            className="p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-colors"
            title="Edit task"
          >
            <Pencil size={18} />
          </button>
          <button
            onClick={onLocalDelete}
            disabled={processing}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors disabled:opacity-50"
            title="Delete task"
          >
            <Trash2 size={18} />
          </button>
        </div>

        {error && (
          <div className="absolute left-1/2 top-1/2  -translate-x-1/2  -translate-y-1/2 bg-red-50 text-red-600 text-[10px] px-2 py-1 rounded border border-red-100 flex items-center gap-1 animate-in fade-in slide-in-from-bottom-1">
            <AlertCircle size={10} />
            <p> {error} </p>
          </div>
        )}
      </div>

      {editMode && (
        <UpdateTodo
          originalTodo={{ _id, user, title, isCompleted, date }}
          setEditMode={setEditMode}
        />
      )}
    </>
  );
};

export default Todo;

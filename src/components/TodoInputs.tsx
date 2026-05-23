import { useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { useTodoPage } from "../context/TodoPageContext";
import useCreateTodo from "../hooks/useCreateTodo";

const TodoInputs = () => {

  // use the context to get the date, time, todo and graph from the page
  const { 
    date, 
    setDate, 
    time, 
    setTime,
    todos,
    setTodos,
    graph,
    setGraph,
    todoStatusRef
  } = useTodoPage();

  // use the custom hook and pass down the todo and graph to make changes after the todo creation
  const {
    title,
    setTitle,
    loading,
    error,
    success,
    handleSubmit 
  } = useCreateTodo({
    date,
    time,
    todos,
    setTodos,
    graph,
    setGraph,
    todoStatusRef
  });
  

  return (
    <>
      <div className="transition-all duration-300 origin-top opacity-100 scale-100">
        <form
          onSubmit={handleSubmit}
          className={`bg-white border border-gray-200 p-6 rounded-lg shadow-sm relative transition-opacity duration-200 ${loading ? "opacity-50 pointer-events-none" : ""}`}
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
            {/* Form Header */}
            <h2 className="font-semibold text-lg">New Task</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

            <div className="flex gap-4">
              {/* Input Field: Date */}
              <div className="flex flex-col gap-1 flex-1">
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
              <div className="flex flex-col gap-1 flex-1">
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
          </div>

          {/* Form Actions */}
          <div className="mt-6 flex justify-end gap-3">
            <button
              disabled={loading}
              type="submit"
              className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition-colors font-semibold"
            >
              Create Todo
            </button>
          </div>
        </form>
      </div>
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
          <span>{success ? "Success" : "Failed"}</span>
        </div>
      )}
    </>
  );
};

export default TodoInputs;


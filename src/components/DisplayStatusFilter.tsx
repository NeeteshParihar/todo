import { useState, useRef, useEffect } from "react";
import { Settings2 } from "lucide-react";
import { useTodoPage } from "../context/TodoPageContext";
import type { ItodoParams } from "../types/todo";

const DisplayStatusFilter = () => {

  const { date, refetch, filterTodoStatus, setFilterTodoStatus } = useTodoPage();
  const [displayMenu, setDisplayMenu] = useState(false);


  const fetchId = useRef<any>(null);

  useEffect(() => {

    if (fetchId.current) clearTimeout(fetchId.current);

    const [year, month, day] = date.split("-").map(Number);
    const startDate = new Date(year, month - 1, day, 0, 0, 0, 0);
    const endDate = new Date(year, month - 1, day, 23, 59, 59, 999);
    const params: ItodoParams = { startDate, endDate, isCompleted: filterTodoStatus };
    setDisplayMenu(false);
    fetchId.current = setTimeout(() => {
      refetch(params);
    }, 500);

  }, [date, filterTodoStatus]);  
  

  return (
    <div className="sticky top-20 z-10 flex justify-end pr-5 md:pr-5 w-full max-w-3xl  m-auto">
      <div className="relative">
        <button
          type="button"
          onClick={() => setDisplayMenu(!displayMenu)}
          className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg shadow-md hover:bg-gray-800 transition-colors"
        >
          <Settings2 size={20} />
          <span className="font-medium text-sm">
            {filterTodoStatus === true
              ? "Completed"
              : filterTodoStatus === false
                ? "Pending"
                : "AllTodo"}
          </span>
        </button>

        <div
          className={`absolute top-full  mt-2 w-32 bg-white border border-gray-200 rounded-lg shadow-xl overflow-hidden flex flex-col transition-all duration-300 ease-in-out ${
            displayMenu
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-2 pointer-events-none"
          }`}
        >
          {[
            { value: null, label: "AllTodo" },
            { value: false, label: "Pending" },
            { value: true, label: "Completed" },
          ].map((option) => (
            <button
              key={String(option.value)}
              type="button"
              className={`px-4 py-2 text-left text-sm hover:bg-gray-100 transition-colors ${
                filterTodoStatus === option.value
                  ? "bg-gray-100 font-semibold text-black"
                  : "text-gray-700"
              }`}
              onClick={() => setFilterTodoStatus(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DisplayStatusFilter;

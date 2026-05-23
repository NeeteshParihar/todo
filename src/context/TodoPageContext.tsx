import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useTodos } from "../hooks/todo";
import { useFetchTimeGraph } from "../hooks/useFetchTimeGraph";
import { deleteTodoService, updateTodoService } from "../services/todo";

import type {
  ITodo,
  ItodoParams,
  TimeGraph,
  IUpdateTodoParams,
} from "../types/todo";

// ─── Shape ───────────────────────────────────────────────────────────────────

interface TodoPageContextValue {
  // date / time selected in the form
  date: string;
  setDate: React.Dispatch<React.SetStateAction<string>>;
  time: string;
  setTime: React.Dispatch<React.SetStateAction<string>>;

  // todos list
  todos: ITodo[];
  setTodos: React.Dispatch<React.SetStateAction<ITodo[]>>;
  todosLoading: boolean;
  todosError: string | null;
  hasNextPage: boolean;
  nextCursor: string | null;
  refetch: (params?: ItodoParams) => void;
  loadMore: () => void;
  todoStatusRef: React.MutableRefObject<boolean | null>;
  filterTodoStatus: boolean | null;
  setFilterTodoStatus: React.Dispatch<React.SetStateAction<boolean | null>>;

  // time-graph
  graph: TimeGraph;
  setGraph: React.Dispatch<React.SetStateAction<TimeGraph>>;
  isGraphLoading: boolean;
  graphError: string | null;

  // actions
  handleDelete: (id: string, todoDate: string) => Promise<void>;
  handleUpdate: (
    updatesInTodo: IUpdateTodoParams,
    originalTodo: ITodo,
  ) => Promise<void>;
}

// ─── Context ─────────────────────────────────────────────────────────────────

export const TodoPageContext = createContext<TodoPageContextValue | null>(null);
// ─── Provider ────────────────────────────────────────────────────────────────

export const TodoPageProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {

  const today = new Date();
  const [date, setDate] = useState(today.toLocaleDateString("en-CA")); // it give the date in the format: YYYY:MM:DD
  const [time, setTime] = useState(
    today.toTimeString().split(" ")[0].slice(0, 5),
  );
  const [filterTodoStatus, setFilterTodoStatus] = useState<boolean | null>(null);

  const [year, month, day] = date.split("-").map(Number);
  const startDate = new Date(year, month - 1, day, 0, 0, 0, 0);
  const endDate = new Date(year, month - 1, day, 23, 59, 59, 999);

  const {
    todos,
    setTodos,
    loading: todosLoading,
    error: todosError,
    hasNextPage,
    nextCursor,
    refetch,
    loadMore,
    todoStatusRef,
  } = useTodos({ startDate, endDate });

  const {
    error: graphError,
    graph,
    isGraphLoading,
    setGraph,
  } = useFetchTimeGraph(date);

  const fetchId = useRef<any>(null);

  const handleDelete = async (id: string, todoDate: string) => {
    try {
      const res = await deleteTodoService(id);
      if (!res.success) throw new Error("Error Deleting the Todo!");

      // Update todos list
      setTodos((prev) => prev.filter((todo) => todo._id !== id));

      // Update graph
      const dateObj = new Date(todoDate);
      const hrs = dateObj.getUTCHours();
      const mins = dateObj.getUTCMinutes();

      const newGraph = { ...graph };
      if (newGraph[hrs]) {
        newGraph[hrs] = newGraph[hrs].filter((min: number) => min !== mins);
        if (newGraph[hrs].length === 0) {
          delete newGraph[hrs];
        }
        setGraph(newGraph);
      }
    } catch (error) {
      console.error("Delete Error:", error);
      throw error;
    }
  };

  const handleUpdate = async (
    updatesInTodo: IUpdateTodoParams,
    originalTodo: ITodo,
  ) => {
    const { _id } = originalTodo; 
    try {
      const res = await updateTodoService({ _id, ...updatesInTodo });
      if (!res.success) throw new Error("Error Updating the Todo!");
      const updatedTodo: ITodo = res.data.todo;

      const isDateChange = updatedTodo.date !== originalTodo.date;

      const updatedTodosList = isDateChange
        ? todos.filter((todo) => todo._id != _id)
        : [...todos];

      if (isDateChange) {
        updatedTodosList.push(updatedTodo);

        for (let i = updatedTodosList.length - 2; i >= 0; i--) {
          if (
            new Date(updatedTodosList[i].date) <
            new Date(updatedTodosList[i + 1].date)
          ) {
            const temp = updatedTodosList[i];
            updatedTodosList[i] = updatedTodosList[i + 1];
            updatedTodosList[i + 1] = temp;
          }
        }
      } else {
        const index = updatedTodosList.findIndex((todo) => todo._id === _id);
        if (index !== -1) {
          updatedTodosList[index] = updatedTodo;
        }
      }

      setTodos(updatedTodosList);

      if (!isDateChange) return;

      // now updating the graph
      // remove previous and add new date to the graph

      const prevHrs = new Date(originalTodo.date).getUTCHours();
      const prevMins = new Date(originalTodo.date).getUTCMinutes();

      let newGraph = { ...graph };

      // remove previous
      newGraph[prevHrs] = newGraph[prevHrs].filter(
        (min: number) => min !== prevMins,
      );
      if (newGraph[prevHrs].length === 0) {
        delete newGraph[prevHrs];
      }

      //add newDates
      const newHrs = new Date(updatedTodo.date).getUTCHours();
      const newMins = new Date(updatedTodo.date).getUTCMinutes();

      if (!newGraph[newHrs]) {
        newGraph[newHrs] = [];
      }
      newGraph[newHrs].push(newMins);
      setGraph(newGraph);
    } catch (error) {
      console.error("Update Error:", error);
      throw error;
    }
  };

  useEffect(() => {
    if (fetchId.current) clearTimeout(fetchId.current);
    fetchId.current = setTimeout(() => {
      setTodos([]);
      refetch({ startDate, endDate, isCompleted: filterTodoStatus });
    }, 500);
  }, [date]);

  return (
    <TodoPageContext.Provider
      value={{
        date,
        setDate,
        time,
        setTime,
        todos,
        setTodos,
        todosLoading,
        todosError,
        hasNextPage,
        nextCursor,
        refetch,
        loadMore,
        todoStatusRef,
        filterTodoStatus,
        setFilterTodoStatus,
        graph,
        setGraph,
        isGraphLoading,
        graphError,
        handleDelete,
        handleUpdate,
      }}
    >
      {children}
    </TodoPageContext.Provider>
  );
};
// ─── Hook ─────────────────────────────────────────────────────────────────────
export const useTodoPage = (): TodoPageContextValue => {
  const ctx = useContext(TodoPageContext);
  if (!ctx)
    throw new Error("useTodoPage must be used inside <TodoPageProvider>");
  return ctx;
};

import { createContext, useContext } from "react";
import { useTodos } from "../hooks/todo";
import { deleteTodoService, updateTodoService } from "../services/todo";
import type { ITodo, ItodoParams, IUpdateTodoParams } from "../types/todo";
import { useUpdateTodo } from "./UpdateTodoContext";

// ─── Shape ───────────────────────────────────────────────────────────────────

interface AllTodoPageContextValue {
  todos: ITodo[];
  setTodos: React.Dispatch<React.SetStateAction<ITodo[]>>;
  todosLoading: boolean;
  todosError: string | null;
  hasNextPage: boolean;
  nextCursor: string | null;
  refetch: (params?: ItodoParams) => void;
  loadMore: () => void;
  handleDelete: (id: string, date?: string) => Promise<void>;
  handleUpdate: (updatesInTodo: IUpdateTodoParams, originalTodo: ITodo) => Promise<void>;

}

// ─── Context ─────────────────────────────────────────────────────────────────

export const AllTodoPageContext = createContext<AllTodoPageContextValue | null>(
  null,
);

// ─── Provider ────────────────────────────────────────────────────────────────

export const AllTodoPageProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const {
    todos,
    setTodos,
    loading: todosLoading,
    error: todosError,
    hasNextPage,
    nextCursor,
    refetch,
    loadMore,
  } = useTodos();

  const handleDelete = async (id: string, _date?: string) => {
    try {
      const res = await deleteTodoService(id);
      if (!res.success) throw new Error("Error Deleting the Todo!");
      setTodos((prev) => prev.filter((todo) => todo._id !== id));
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

    console.log("checking for updates");
    console.log(updatesInTodo);
   
    try {
      const res = await updateTodoService({ _id, ...updatesInTodo});
      
      if (!res.success) throw new Error("Error Updating the Todo!");
      const updatedTodo: ITodo = res.data.todo;    
      console.log("printing the updates todod")
      console.log(updatedTodo)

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
    } catch (error) {
      console.error("Update Error:", error);
      throw error;
    }
  };

  return (
    <AllTodoPageContext.Provider
      value={{
        todos,
        setTodos,
        todosLoading,
        todosError,
        hasNextPage,
        nextCursor,
        refetch,
        loadMore,
        handleDelete,
        handleUpdate
      }}
    >
      {children}
    </AllTodoPageContext.Provider>
  );
};

// ─── Hook ─────────────────────────────────────────────────────────────────────

export const useAllTodoPage = (): AllTodoPageContextValue => {
  const ctx = useContext(AllTodoPageContext);
  if (!ctx)
    throw new Error("useAllTodoPage must be used inside <AllTodoPageProvider>");
  return ctx;
};

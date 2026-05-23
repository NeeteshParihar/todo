import { useState, createContext, useContext } from "react";
import { useFetchTimeGraph } from "../hooks/useFetchTimeGraph";
import type { TimeGraph, IUpdateTodoParams } from "../types/todo";

import type { ITodo } from "../types/todo";
import { TodoPageContext } from "./TodoPageContext";
import { AllTodoPageContext } from "./AllTodoPageContext";

export interface TodoPageContextValue {
  // date / time selected in the form
  date: string;
  setDate: React.Dispatch<React.SetStateAction<string>>;
  time: string;
  setTime: React.Dispatch<React.SetStateAction<string>>;
  title: string;
  setTitle: React.Dispatch<React.SetStateAction<string>>;
  isCompleted: boolean;
  setIsCompleted: React.Dispatch<React.SetStateAction<boolean>>;
  graph: TimeGraph;
  setGraph: React.Dispatch<React.SetStateAction<TimeGraph>>;
  isGraphLoading: boolean;
  graphError: string | null;
  handleUpdate: (
    updatesInTodo: IUpdateTodoParams,
    originalTodo: ITodo,
  ) => Promise<void>;
}

export const UpdateTodoContext = createContext<TodoPageContextValue | null>(null);

export const UpdateTodoContextProvider = ({
  originalTodo,
  children,
}: {
  originalTodo: ITodo;
  children: React.ReactNode;
}) => {

  // states for the update form
  const [title, setTitle] = useState(originalTodo.title);
  const today = new Date(originalTodo.date);
  const [date, setDate] = useState(today.toLocaleDateString("en-CA")); // it give the date in the format: YYYY:MM:DD
  const [time, setTime] = useState(
    today.toTimeString().split(" ")[0].slice(0, 5),
  );
  const [isCompleted, setIsCompleted] = useState<boolean>(
    originalTodo.isCompleted,
  );

  // we need the graph at the update so user can check for the timeline and can resolve coflict by its own
  const {
    error: graphError,
    graph,
    isGraphLoading,
    setGraph,
  } = useFetchTimeGraph(date);

  const ctx = useContext(AllTodoPageContext) || useContext(TodoPageContext);

  if (!ctx)
    throw new Error(
      "can't use AllTodoPageContext and TodoPageContext in updateTodoContext!",
    );

  const { handleUpdate } = ctx;

  return (
    <UpdateTodoContext
      value={{
        title,
        setTitle,
        time,
        setTime,
        date,
        setDate,
        isCompleted,
        setIsCompleted,
        graph,
        setGraph,
        isGraphLoading,
        graphError,
        handleUpdate,
      }}
    >
      {children}
    </UpdateTodoContext>
  );
};

export const useUpdateTodo = () => {
  const context = useContext(UpdateTodoContext);
  if (!context) {
    throw new Error("useUpdateTodo must be used within UpdateTodoContextProvider");
  }
  return context;
};

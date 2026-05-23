import { useCallback, useState } from "react";
import { createTodo } from "../services/todo";
import useLocalStorage from "./useLocalStorage";
import type { ITodo, TimeGraph } from "../types/todo";

interface UseCreateTodoProps {
  date: string;
  time: string;
  todos: ITodo[];
  setTodos: React.Dispatch<React.SetStateAction<ITodo[]>>;
  graph: TimeGraph;
  setGraph: React.Dispatch<React.SetStateAction<TimeGraph>>;
  todoStatusRef: React.MutableRefObject<boolean | null>;
}

interface UseCreateTodoReturn {
  title: string;
  setTitle: (value: string) => void;
  loading: boolean;
  error: string | null;
  success: boolean | null;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
}

const useCreateTodo = ({
  date,
  time,
  todos,
  setTodos,
  graph,
  setGraph,
  todoStatusRef,
}: UseCreateTodoProps): UseCreateTodoReturn => {
    
  const [title, setTitle] = useLocalStorage("title", "");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean | null>(null);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {

      e.preventDefault();
      if (!title.trim()) return;

      setLoading(true);
      setError(null);
      setSuccess(null);

      try {
        const res = await createTodo({ title, date, time });
        if (!res.success) throw new Error("Network response not ok");
        const newTodo: ITodo = res.data.todo;    
        
        // true means completed is the current stored todos are not completed i.e pending then add the todo
        if (todoStatusRef.current != true ) {
          const updatedTodos = [...todos, newTodo];
          updatedTodos.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
          setTodos(updatedTodos);
        }

        // Update the graph
        const updatedGraph = { ...graph };
        const newTodoDate = new Date(newTodo.date);
        const hrs = newTodoDate.getUTCHours();
        const mins = newTodoDate.getUTCMinutes();

        if (!updatedGraph[hrs]) updatedGraph[hrs] = [];
        if (!updatedGraph[hrs].includes(mins)) {
          updatedGraph[hrs] = [...updatedGraph[hrs], mins].sort((a, b) => a - b);
        }
        setGraph(updatedGraph);

        setSuccess(true);
        setTitle(""); // Clear title on success
      } catch (err: any) {
        console.error("error creating todo", err);
        setError(err?.response?.data?.message || "Failed to create todo");
        setSuccess(false);
      } finally {
        setLoading(false);
        setTimeout( ()=> setSuccess(null), 500);
      }
    },
    [title, date, time, todos, setTodos, graph, setGraph, setTitle, todoStatusRef]
  );

  return {
    title,
    setTitle,
    loading,
    error,
    success,
    handleSubmit,
  };
};

export default useCreateTodo;
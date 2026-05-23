
import { useState, useEffect, useCallback, useRef } from "react";

import { getTodos } from "../services/todo";
import type { ITodo, ItodoParams } from "../types/todo";

export type SetTodos = React.Dispatch<React.SetStateAction<ITodo[]>>;

interface UseTodosReturn {
    todos: ITodo[];
    setTodos: SetTodos;
    loading: boolean;
    error: string | null;   
    hasNextPage: boolean;
    nextCursor: string | null;
    // replaces the list (used for filter changes / initial load)
    refetch: (params?: ItodoParams) => void;
    // appends the next page to the existing list (used for infinite scroll)
    loadMore: () => void;
    todoStatusRef: React.MutableRefObject<boolean | null>;
}

export const useTodos = (initialParams: ItodoParams = {}): UseTodosReturn => {
    
    // todos results and its response flags
    const [todos, setTodos] = useState<ITodo[]>([]);
    const [hasNextPage, setHasNextPage] = useState<boolean>(false);
    const [nextCursor, setNextCursor] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);


    // the Ref hooks are used here to solve concurrency problem like to stop refecthing the same todos because the cursor based pagination triggering it fast
    // and also load more needs the values on which it will be called so we need these refs 
    // Tracks the latest filter params so loadMore can reuse them
    const currentParamsRef = useRef<ItodoParams>(initialParams);
    // Tracks the latest cursor so loadMore always reads the up-to-date value
    const nextCursorRef = useRef<string | null>(null);
    const hasNextPageRef = useRef<boolean>(false);
    const loadingRef = useRef<boolean>(false);
    // Keep refs in sync with state
    nextCursorRef.current = nextCursor;
    hasNextPageRef.current = hasNextPage;

    // the will keep track what kind of todos it storing
    // for mixed todo status i.e completed and pending --> null
    // for pending ---> false
    // for completed ---> true
    const todoStatusRef = useRef<boolean | null>(initialParams.isCompleted ?? null);

    

    // REPLACE todos — used for filter changes or initial load
    const fetchTodos = useCallback(async (params: ItodoParams = initialParams) => {
       
        currentParamsRef.current = params;
        todoStatusRef.current = params.isCompleted ?? null; // this syntax tells if isCompleted is null or undefined then return the value null else use the left hand side value
        setLoading(true);
        loadingRef.current = true;
        setError(null);

        try {
            const response = await getTodos(params);
            if (response.success) {
                setTodos(response.data.todos);
                setHasNextPage(response.data.hasNextPage);
                setNextCursor(response.data.nextCursor);
                hasNextPageRef.current = response.data.hasNextPage;
                nextCursorRef.current = response.data.nextCursor;
            }
        } catch (err: any) {
            const message =
                err?.response?.data?.message || err?.message || "Failed to fetch todos";
            setError(message);
        } finally {
            setLoading(false);
            loadingRef.current = false;
        }
    }, []);

    // APPEND todos — used for infinite scroll "load next page"
    const loadMore = useCallback(async () => {
        // Guard: only run when there is a next page and we are not already loading
        if (!hasNextPageRef.current || !nextCursorRef.current || loadingRef.current) return;

        setLoading(true);
        loadingRef.current = true;
        setError(null);

        try {
            const params: ItodoParams = {
                ...currentParamsRef.current,
                nextCursor: nextCursorRef.current,
            };

            const response = await getTodos(params);

            if (response.success) {
                // Update refs immediately to prevent race conditions during state updates
                hasNextPageRef.current = response.data.hasNextPage;
                nextCursorRef.current = response.data.nextCursor;

                // Append — do NOT replace the existing list, and filter duplicates
                setTodos((prev) => {
                    const existingIds = new Set(prev.map(t => t._id));
                    const uniqueNewTodos = response.data.todos.filter((t: ITodo) => !existingIds.has(t._id));
                    return [...prev, ...uniqueNewTodos];
                });
                setHasNextPage(response.data.hasNextPage);
                setNextCursor(response.data.nextCursor);
            }
        } catch (err: any) {
            const message =
                err?.response?.data?.message || err?.message || "Failed to load more todos";
            setError(message);
        } finally {
            setLoading(false);
            loadingRef.current = false;
        }
    }, []);

    useEffect(() => {
        fetchTodos(initialParams);
    }, []);

    return {
        todos,
        setTodos,
        loading,
        error,
        hasNextPage,
        nextCursor,
        refetch: fetchTodos,
        loadMore,
        todoStatusRef,
    };
};

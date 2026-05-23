import { useEffect, useRef, useContext, useCallback } from "react";
import type { ITodo } from "../types/todo";
import Todo from "./Todo";

// To make this component work in both Todo and AllTodo pages without props,
// we'll try to consume from the TodoPageContext first, and if that fails,
// we'll fall back to the AllTodoPageContext.
import { TodoPageContext } from "../context/TodoPageContext";
import { AllTodoPageContext } from "../context/AllTodoPageContext";

// import the service

// Returns "YYYY-MM-DD" from an ISO date string, ignoring time
const getDateKey = (dateStr: string): string => {
  const d = new Date(dateStr);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

// Formats "YYYY-MM-DD" into a human-readable heading e.g. "Wednesday, 7 May 2026"
const formatHeading = (dateKey: string): string => {
  const [year, month, day] = dateKey.split("-").map(Number);
  const d = new Date(year, month - 1, day);
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const DisplayTodo = () => {
  // Determine context to use
  // when we will be at todo page it will give the todoPageCtx and when we will be at allTodo page it will give the allTodoPageCtx
  const todoPageCtx = useContext(TodoPageContext);
  const allTodoPageCtx = useContext(AllTodoPageContext);

  const ctx = todoPageCtx || allTodoPageCtx;

  if (!ctx) {
    throw new Error(
      "DisplayTodo must be used within either TodoPageProvider or AllTodoPageProvider",
    );
  }

  // We map 'todosLoading' to 'loading' if coming from TodoPageContext
  const todos = ctx.todos;
  const hasNextPage = ctx.hasNextPage;
  const loading = ctx.todosLoading;
  const onLoadMore = ctx.loadMore;  

  // Sentinel element at the bottom of the list
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // When the sentinel enters the viewport and there is a next page, load more
        if (entries[0].isIntersecting && hasNextPage && !loading) {
          onLoadMore();
        }
      },
      {
        // Start loading slightly before the user hits the very bottom
        rootMargin: "200px",
      },
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [hasNextPage, loading, onLoadMore]);

  if (todos.length === 0 && !loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-400">
        <p className="text-lg font-medium">No todos found</p>
        <p className="text-sm mt-1">Try adjusting your filters</p>
      </div>
    );
  }

  // Group todos by calendar day, preserving the order they arrive from the API
  const grouped = todos.reduce<Record<string, ITodo[]>>((acc, todo) => {
    const key = getDateKey(todo.date);
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(todo);
    return acc;
  }, {});

  // Sort date keys descending (newest first)
  const sortedKeys = Object.keys(grouped).sort((a, b) => b.localeCompare(a));

  return (
    <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto mt-4 px-4">
      {sortedKeys.map((dateKey) => (
        <section key={dateKey}>
          {/* Date heading */}
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2 px-1">
            {formatHeading(dateKey)}
          </h2>

          {/* All todos for this day */}
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm">
            {grouped[dateKey].map((todo) => (
              <Todo key={todo._id} {...todo} displayOption="time" />
            ))}
          </div>
        </section>
      ))}

      {/* Sentinel — IntersectionObserver watches this element */}
      <div ref={sentinelRef} className="h-1" aria-hidden="true" />

      {/* Loading spinner shown while fetching the next page */}
      {loading && (
        <div className="flex justify-center py-6">
          <div className="w-6 h-6 border-2 border-gray-300 border-t-black rounded-full animate-spin" />
        </div>
      )}

      {/* End of list indicator */}
      {!hasNextPage && todos.length > 0 && (
        <p className="text-center text-xs text-gray-400 pb-8">
          You've reached the end
        </p>
      )}
    </div>
  );
};

export default DisplayTodo;

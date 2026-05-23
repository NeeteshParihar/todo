import { AllTodoPageProvider } from "../context/AllTodoPageContext";
import TodoFilter from "../components/TodoFilter";
import DisplayTodo from "../components/DisplayTodo";

export default function AllTodo() {
  return (
    <AllTodoPageProvider>
      <div className="my-5">
        <TodoFilter />
        <DisplayTodo />
      </div>
    </AllTodoPageProvider>
  );
}

import { TodoPageProvider } from "../context/TodoPageContext";
import AddTodoForm from "../components/AddTodoForm";
import DisplayTodo from "../components/DisplayTodo";
import DisplayTimeGraph from "../components/DisplayTimeGraph";
import DisplayStatusFilter from "../components/DisplayStatusFilter";

export default function Todo() {
  return (
    <TodoPageProvider>
      <div className="space-y-8 pb-12">
        <AddTodoForm />
        <DisplayTimeGraph />
        <DisplayStatusFilter />
        <DisplayTodo />
      </div>
    </TodoPageProvider>
  );
}

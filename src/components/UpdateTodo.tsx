import { UpdateTodoContextProvider } from "../context/UpdateTodoContext";
import type { ITodo } from "../types/todo";
import DisplayTimeGraphInUpdate from "./DisplayTimeGraphInUpdate";
import UpdateTodoForm from "./UpdateTodoForm";

import { X } from "lucide-react";

const UpdateTodo = ({
  originalTodo,
  setEditMode,
}: {
  originalTodo: ITodo;
  setEditMode: (value: boolean) => void;
}) => {


  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-white/90 backdrop-blur-md p-4 overflow-y-auto">
      
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-gray-100 my-auto">
      

        <div className="p-6 md:p-10">
          <UpdateTodoContextProvider originalTodo={originalTodo}>
            <UpdateTodoForm originalTodo={originalTodo} setEditMode={setEditMode} />
            <DisplayTimeGraphInUpdate />
          </UpdateTodoContextProvider>
        </div>

      </div>
    </div>
  );
};  

export default UpdateTodo;

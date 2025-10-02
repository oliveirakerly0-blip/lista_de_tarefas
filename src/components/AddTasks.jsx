import { useState } from "react";
import Input from "./Input";
function AddTasks({ onAddTaskSubmit }) {
  const [Title, setTitle] = useState("");
  const [Description, setDescription] = useState("");

  return (
    <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col">
      <Input
        type="text"
        placeholder="digite o titulo da tarefa"
      
        value={Title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <Input
        type="text"
        placeholder="digite a descrição da tarefa"
        value={Description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <button
        onClick={() => {
          if (!Title.trim() || !Description.trim()){
            return alert("preencha o titulo e a descrição da tarefa");
          }
          onAddTaskSubmit(Title, Description);
          setTitle ("");
          setDescription("");
        }}
        className="bg-slate-500 text-white px-4 py-2 rounded-md font-medium"
      >
        adicionar
      </button>
    </div>
  );
}
export default AddTasks;

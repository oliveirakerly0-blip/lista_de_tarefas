import { useEffect, useState } from "react";
import AddTasks from "./components/AddTasks";
import Tasks from "./components/Tasks";
import { v4 as uuidv4 } from "uuid";
import Title from "./components/Title";
function App() {
  const [tasksItens, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasksItens")) || []
  );

  useEffect(() => {
    localStorage.setItem("tasksItens", JSON.stringify(tasksItens));
  }, [tasksItens]);
  useEffect(() => {
    async function fetchTasks() {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=10"
      );
      method: "get";
      const data = await response.json();
     setTasks (data)
    }
    //pegar api para ter tarefas
    //fetchTasks();
  }, []);
  function onTaskClick(taskid) {
    const newTasks = tasksItens.map((task) =>
      task.id === taskid ? { ...task, isCompleted: !task.isCompleted } : task
    );
    setTasks(newTasks);
  }

  function onDeleteTaskClick(taskid) {
    const newTasks = tasksItens.filter((task) => task.id !== taskid);
    setTasks(newTasks);
  }

  function onAddTaskSubmit(title, description) {
    const newTask = {
      id: uuidv4(),
      title,
      description,
      isCompleted: false,
    };
    setTasks([...tasksItens, newTask]);
  }

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <Title >
          gerenciador de tarefas
        </Title>
        <AddTasks onAddTaskSubmit={onAddTaskSubmit} />
        <Tasks
          tasks={tasksItens}
          onTaskClick={onTaskClick}
          onDeleteTaskClick={onDeleteTaskClick}
        />
      </div>
    </div>
  );
}

export default App;

import { useState } from "react";

function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const addTask = () => {
    if (input.trim() === "") return;
    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: input.trim(),
        completed: false,
      },
    ]);
    setInput("");
  };
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };
  const toggleCompleted = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };
  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Todo App with Rules</h1>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          className="grow border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Add a new task"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addTask();
          }}
        />
        <button
          onClick={addTask}
          disabled={input.trim() === ""}
          className={`px-4 py-2 rounded text-white ${
            input.trim() === ""
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          Add
        </button>
      </div>

      <ul>
        {tasks.length === 0 && (
          <li className="text-gray-500 italic">No tasks added yet.</li>
        )}
        {tasks.map((task) => (
          <li key={task.id} className="flex items-center justify-between mb-2">
            <label className="flex items-center gap-2 cursor-pointer grow">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleCompleted(task.id)}
                className="cursor-pointer"
              />
              <span
                className={`${
                  task.completed ? "line-through text-gray-400" : ""
                }`}
              >
                {task.text}
              </span>
            </label>
            <button
              onClick={() => deleteTask(task.id)}
              className="text-red-600 hover:text-red-800 font-bold px-2"
              aria-label="Delete task"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-4 text-sm text-gray-700">
        Total tasks: <strong>{tasks.length}</strong> | Completed tasks:{" "}
        <strong>{completedCount}</strong>
      </div>
    </div>
  );
}

export default TodoApp;

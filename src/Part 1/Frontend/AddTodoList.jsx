import { useState } from "react";
import "../../assets/App.css";
function AddTodoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(null);

  const handleAddTask = () => {
    if (task.trim() === "") return;

    if (editTask !== null) {
      setTasks(
        tasks.map((item) => {
          item.id === editTask ? { ...item, text: task } : item;
        })
      );
      setEditTask(null);
    } else {
      setTasks([...tasks, { id: Date.now(), text: task }]);
    }
    setTask("");
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((taskItem) => taskItem.id !== id));

    if (editId === id) {
      setEditId(null);
      setTask("");
    }
  };

  const handleEditTask = (id) => {
    const taskToEdit = tasks.find((item) => item.id === id);
    setTask(taskToEdit.text);
    setEditId(id);
  };

  return (
    <div style={{ padding: "1.5rem" }} className="list-header">
      <h1>Add Tasks</h1>
      <input
        type="text"
        placeholder="Add new task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        className="input-info"
      />
      <button onClick={handleAddTask} className="addTask">
        Add
      </button>

      <ul className="task-title">
        {tasks.map((item) => (
          <li key={item.id} className="task-text">
            {item.text}
            <button onClick={() => handleEditTask(item.id)} className="editBtn">
              Edit
            </button>
            {" | "}
            <button
              onClick={() => handleDeleteTask(item.id)}
              className="deleteBtn"
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AddTodoList;

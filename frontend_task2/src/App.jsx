import { useState, useEffect } from "react";
import API from "./api";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getTasks = async () => {
    try {
      setLoading(true);

      const res = await API.get("/");

      setTasks(res.data);
    } catch (err) {
      setError("Failed to fetch tasks");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getTasks();
  }, []);

  const addTask = async () => {
    if (!title.trim()) return;

    try {
      await API.post("/", {
        title,
        description,
        completed: false,
      });

      setTitle("");
      setDescription("");

      getTasks();
    } catch (err) {
      setError("Failed to add task");
      console.log(err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/${id}`);

      getTasks();
    } catch (err) {
      setError("Failed to delete task");
      console.log(err);
    }
  };

  const toggleTask = async (task) => {
    try {
      await API.put(`/${task._id}`, {
        ...task,
        completed: !task.completed,
      });

      getTasks();
    } catch (err) {
      setError("Failed to update task");
      console.log(err);
    }
  };

  const editTask = (task) => {
    setEditingId(task._id);
    setTitle(task.title);
    setDescription(task.description);
  };

  const updateTask = async () => {
    try {
      await API.put(`/${editingId}`, {
        title,
        description,
      });

      setEditingId(null);
      setTitle("");
      setDescription("");

      getTasks();
    } catch (err) {
      setError("Failed to update task");
      console.log(err);
    }
  };

  return (
    <div className="container">
      <h1>Task Manager</h1>

      {error && <p className="error">{error}</p>}

      <div className="input-group">
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {editingId ? (
          <button onClick={updateTask}>
            Update Task
          </button>
        ) : (
          <button onClick={addTask}>
            Add Task
          </button>
        )}
      </div>

      {loading ? (
        <p className="loading">Loading...</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task._id}>
              <div>
                <h3
                  onClick={() => toggleTask(task)}
                  style={{
                    textDecoration: task.completed
                      ? "line-through"
                      : "none",
                    cursor: "pointer",
                  }}
                >
                  {task.title}
                </h3>

                <p>{task.description}</p>

                <small>
                  Status:{" "}
                  {task.completed
                    ? "Completed"
                    : "Pending"}
                </small>
              </div>

              <div className="btn-group">
                <button onClick={() => editTask(task)}>
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task._id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
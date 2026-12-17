import { useEffect, useState } from "react";
import { getTasks, addTask, updateTask, deleteTask } from "./services/api";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const showError = (error) =>
    setMessage(error.response?.data?.message || "Something went wrong. Check the backend.");

  useEffect(() => {
    getTasks()
      .then((res) => setTasks(res.data))
      .catch(showError)
      .finally(() => setLoading(false));
  }, []);

  const replaceTask = (updated) =>
    setTasks((list) => list.map((t) => (t._id === updated._id ? updated : t)));

  const handleSave = async (data) => {
    try {
      if (editingTask) {
        const res = await updateTask(editingTask._id, data);
        replaceTask(res.data);
        setEditingTask(null);
        setMessage("Task updated");
      } else {
        const res = await addTask(data);
        setTasks((list) => [res.data, ...list]);
        setMessage("Task added");
      }
      return true;
    } catch (error) {
      showError(error);
      return false;
    }
  };

  const handleToggle = async (task) => {
    try {
      const res = await updateTask(task._id, { completed: !task.completed });
      replaceTask(res.data);
    } catch (error) {
      showError(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks((list) => list.filter((t) => t._id !== id));
      if (editingTask?._id === id) setEditingTask(null);
      setMessage("Task deleted");
    } catch (error) {
      showError(error);
    }
  };

  return (
    <main className="container">
      <h1>Task Manager</h1>
      <TaskForm
        key={editingTask?._id || "new"}
        editingTask={editingTask}
        onSave={handleSave}
        onCancel={() => setEditingTask(null)}
      />
      {message && <p className="message">{message}</p>}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <TaskList tasks={tasks} onToggle={handleToggle} onEdit={setEditingTask} onDelete={handleDelete} />
      )}
    </main>
  );
}
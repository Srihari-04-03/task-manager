import { useState } from "react";

export default function TaskForm({ editingTask, onSave, onCancel }) {
  const [title, setTitle] = useState(editingTask?.title || "");
  const [description, setDescription] = useState(editingTask?.description || "");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("Title is required");

    const saved = await onSave({ title, description });
    if (saved) {
      setTitle("");
      setDescription("");
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
      <button type="submit">{editingTask ? "Update" : "Add"}</button>
      {editingTask && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
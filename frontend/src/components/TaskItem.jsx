export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  return (
    <li className={task.completed ? "task done" : "task"}>
      <input type="checkbox" checked={task.completed} onChange={() => onToggle(task)} />
      <div>
        <h3>{task.title}</h3>
        <p>{task.description}</p>
      </div>
      <button onClick={() => onEdit(task)}>Edit</button>
      <button onClick={() => onDelete(task._id)}>Delete</button>
    </li>
  );
}
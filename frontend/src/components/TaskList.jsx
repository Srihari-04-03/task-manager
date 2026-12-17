import TaskItem from "./TaskItem";

export default function TaskList({ tasks, ...actions }) {
  if (tasks.length === 0) return <p>No tasks yet.</p>;

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task._id} task={task} {...actions} />
      ))}
    </ul>
  );
}
import NewTask from './NewTask';
import Task from './Task';

export default function ProjectDetails({ project, onDelete, onAddTask, onDeleteTask, tasks }) {
  function handleDelete() {
    onDelete(project.id);
  }

  return (
    <div className="flex-1 p-8 rounded-2xl">
      {/* Header Section with Button */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-4xl font-bold">{project.title}</h2>
        <button
          className="px-4 py-2 bg-red-500 text-white text-sm font-medium rounded-md"
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>
      {/* Due Date Section */}
      <p className="text-md text-gray-600 mb-4">
        <span className="font-semibold">Due Date: </span>
        {new Date(project.dueDate).toLocaleDateString()}
      </p>
      {/* Description Section */}
      <p className="text-lg mb-6 whitespace-pre-line">{project.description}</p>

      <hr className="my-6" />

      {/* Subtle Prompt */}
      <p className="text-lg fw-bold">
        TASKS:
      </p>
      <Task onAdd={onAddTask} onDelete={onDeleteTask} tasks={tasks}/>
    </div>
  );
}

import TaskForm from './TaskForm';
const toDateInput = (date) => date ? new Date(date).toISOString().slice(0, 10) : '';
export default function EditTaskModal({ task, onClose, onSave }) {
  if (!task) return null;
  return <div className="fixed inset-0 z-40 grid place-items-center bg-slate-900/50 p-4"><div className="card w-full max-w-2xl"><h3 className="mb-4 text-xl font-bold">Edit Task</h3><TaskForm initialValues={{ ...task, dueDate: toDateInput(task.dueDate) }} submitLabel="Update Task" onSubmit={(values) => onSave(task._id, values)} onCancel={onClose} /></div></div>;
}

export default function DeleteConfirmationModal({ open, title = 'Delete task?', message = 'This action cannot be undone.', onCancel, onConfirm }) {
  if (!open) return null;
  return <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/50 p-4"><div className="card w-full max-w-md"><h3 className="text-xl font-bold">{title}</h3><p className="mt-2 text-slate-600">{message}</p><div className="mt-6 flex justify-end gap-3"><button className="btn-muted" onClick={onCancel}>Cancel</button><button className="btn-danger" onClick={onConfirm}>Delete</button></div></div></div>;
}

import { useForm } from 'react-hook-form';

export default function TaskForm({ onSubmit, initialValues, submitLabel = 'Save Task', onCancel }) {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ defaultValues: initialValues || { title: '', description: '', priority: 'Medium', dueDate: '' } });
  const submit = async (values) => { await onSubmit({ ...values, dueDate: values.dueDate || undefined }); if (!initialValues) reset(); };
  return <form onSubmit={handleSubmit(submit)} className="grid gap-4">
    <div><input className="input" placeholder="Task title" {...register('title', { required: 'Title is required', minLength: { value: 2, message: 'At least 2 characters' } })} />{errors.title && <p className="mt-1 text-sm text-rose-600">{errors.title.message}</p>}</div>
    <textarea className="input min-h-28" placeholder="Description" {...register('description')} />
    <div className="grid gap-4 sm:grid-cols-2"><select className="input" {...register('priority')}><option>Low</option><option>Medium</option><option>High</option></select><input className="input" type="date" {...register('dueDate')} /></div>
    <div className="flex justify-end gap-3">{onCancel && <button className="btn-muted" type="button" onClick={onCancel}>Cancel</button>}<button disabled={isSubmitting} className="btn-primary" type="submit">{submitLabel}</button></div>
  </form>;
}

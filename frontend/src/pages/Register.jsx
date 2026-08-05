import { useForm } from 'react-hook-form';
import { Link, Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
export default function Register() {
  const { register: createAccount, isAuthenticated } = useAuth();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  if (isAuthenticated) return <Navigate to="/" replace />;
  const submit = async (values) => { try { await createAccount(values); } catch (error) { toast.error(error.response?.data?.message || 'Registration failed'); } };
  return <main className="grid min-h-screen place-items-center p-4"><form onSubmit={handleSubmit(submit)} className="card w-full max-w-md"><h1 className="text-3xl font-bold">Create account</h1><p className="mb-6 mt-2 text-slate-500">Start organizing work today.</p><div className="grid gap-4"><input className="input" placeholder="Name" {...register('name', { required: 'Name is required', minLength: 2 })} />{errors.name && <p className="text-sm text-rose-600">Name is required</p>}<input className="input" placeholder="Email" type="email" {...register('email', { required: 'Email is required' })} /><input className="input" placeholder="Password" type="password" {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'At least 6 characters' } })} />{errors.password && <p className="text-sm text-rose-600">{errors.password.message}</p>}<button disabled={isSubmitting} className="btn-primary w-full">Register</button></div><p className="mt-5 text-center text-sm">Already registered? <Link className="font-semibold text-indigo-600" to="/login">Login</Link></p></form></main>;
}

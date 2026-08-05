import { useForm } from 'react-hook-form';
import { Link, Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  if (isAuthenticated) return <Navigate to="/" replace />;
  const submit = async (values) => { try { await login(values); } catch (error) { toast.error(error.response?.data?.message || 'Login failed'); } };
  return <main className="grid min-h-screen place-items-center p-4"><form onSubmit={handleSubmit(submit)} className="card w-full max-w-md"><h1 className="text-3xl font-bold">Welcome back</h1><p className="mb-6 mt-2 text-slate-500">Login to manage your tasks.</p><div className="grid gap-4"><input className="input" placeholder="Email" type="email" {...register('email', { required: 'Email is required' })} />{errors.email && <p className="text-sm text-rose-600">{errors.email.message}</p>}<input className="input" placeholder="Password" type="password" {...register('password', { required: 'Password is required' })} /><button disabled={isSubmitting} className="btn-primary w-full">Login</button></div><p className="mt-5 text-center text-sm">No account? <Link className="font-semibold text-indigo-600" to="/register">Register</Link></p></form></main>;
}

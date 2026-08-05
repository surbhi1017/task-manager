import { FiLogOut } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
export default function Navbar() {
  const { user, logout } = useAuth();
  return <header className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur"><div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4"><h1 className="text-xl font-bold text-indigo-700">TaskFlow</h1><div className="flex items-center gap-3"><span className="hidden text-sm text-slate-600 sm:block">{user?.name}</span><button onClick={logout} className="btn-muted"><FiLogOut /> Logout</button></div></div></header>;
}

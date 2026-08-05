import { FiCheckCircle, FiClock, FiList } from 'react-icons/fi';
export default function Sidebar({ filter, setFilter }) {
  const items = [{ id: 'all', label: 'All', icon: FiList }, { id: 'pending', label: 'Pending', icon: FiClock }, { id: 'completed', label: 'Completed', icon: FiCheckCircle }];
  return <aside className="card h-fit lg:sticky lg:top-24"><nav className="grid gap-2">{items.map(({ id, label, icon: Icon }) => <button key={id} onClick={() => setFilter(id)} className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left font-medium ${filter === id ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}><Icon />{label}</button>)}</nav></aside>;
}

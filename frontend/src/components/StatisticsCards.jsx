import { FiAlertTriangle, FiCheckCircle, FiClock, FiList } from 'react-icons/fi';
export default function StatisticsCards({ stats }) {
  const cards = [{ label: 'Total Tasks', value: stats.total, icon: FiList, color: 'text-indigo-600' }, { label: 'Completed Tasks', value: stats.completed, icon: FiCheckCircle, color: 'text-emerald-600' }, { label: 'Pending Tasks', value: stats.pending, icon: FiClock, color: 'text-amber-600' }, { label: 'Overdue Tasks', value: stats.overdue, icon: FiAlertTriangle, color: 'text-rose-600' }];
  return <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(({ label, value = 0, icon: Icon, color }) => <div className="card" key={label}><div className="flex items-center justify-between"><div><p className="text-sm text-slate-500">{label}</p><p className="mt-2 text-3xl font-bold">{value}</p></div><Icon className={`text-3xl ${color}`} /></div></div>)}</div>;
}

import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api/axios';
import DeleteConfirmationModal from '../components/DeleteConfirmationModal';
import EditTaskModal from '../components/EditTaskModal';
import FilterDropdown from '../components/FilterDropdown';
import Loader from '../components/Loader';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import Sidebar from '../components/Sidebar';
import SortDropdown from '../components/SortDropdown';
import StatisticsCards from '../components/StatisticsCards';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({});
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('newest');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = { status: filter, sort, search };
      const [taskRes, statsRes] = await Promise.all([api.get('/tasks', { params }), api.get('/tasks/stats')]);
      setTasks(taskRes.data);
      setStats(statsRes.data);
    } catch (error) { toast.error(error.response?.data?.message || 'Could not load tasks'); }
    finally { setLoading(false); }
  }, [filter, sort, search]);

  useEffect(() => { const id = setTimeout(fetchData, 250); return () => clearTimeout(id); }, [fetchData]);
  const createTask = async (values) => { await api.post('/tasks', values); toast.success('Task created'); fetchData(); };
  const updateTask = async (id, values) => { await api.put(`/tasks/${id}`, values); setEditing(null); toast.success('Task updated'); fetchData(); };
  const toggleTask = async (id) => { await api.patch(`/tasks/${id}/toggle`); fetchData(); };
  const deleteTask = async () => { await api.delete(`/tasks/${deleting._id}`); setDeleting(null); toast.success('Task deleted'); fetchData(); };
  const deleteCompleted = async () => { const { data } = await api.delete('/tasks/completed'); toast.success(`${data.deletedCount} completed tasks deleted`); fetchData(); };

  return <div><Navbar /><main className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[240px_1fr]"><Sidebar filter={filter} setFilter={setFilter} /><section className="grid gap-6"><StatisticsCards stats={stats} /><div className="card"><h2 className="mb-4 text-xl font-bold">Add Task</h2><TaskForm onSubmit={createTask} /></div><div className="flex flex-col gap-3 md:flex-row"><SearchBar value={search} onChange={setSearch} /><FilterDropdown value={filter} onChange={setFilter} /><SortDropdown value={sort} onChange={setSort} /><button className="btn-danger whitespace-nowrap" onClick={deleteCompleted}>Delete Completed</button></div>{loading ? <Loader label="Loading tasks..." /> : <div className="grid gap-4">{tasks.length ? tasks.map((task) => <TaskCard key={task._id} task={task} onToggle={toggleTask} onEdit={setEditing} onDelete={setDeleting} />) : <div className="card text-center text-slate-500">No tasks found.</div>}</div>}</section></main><EditTaskModal task={editing} onClose={() => setEditing(null)} onSave={updateTask} /><DeleteConfirmationModal open={Boolean(deleting)} onCancel={() => setDeleting(null)} onConfirm={deleteTask} /></div>;
}

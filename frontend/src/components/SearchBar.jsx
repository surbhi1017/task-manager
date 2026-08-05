import { FiSearch } from 'react-icons/fi';
export default function SearchBar({ value, onChange }) { return <label className="relative block flex-1"><FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" /><input className="input pl-11" placeholder="Search title or description..." value={value} onChange={(e) => onChange(e.target.value)} /></label>; }

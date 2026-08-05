import { Link } from 'react-router-dom';
export default function NotFound() { return <main className="grid min-h-screen place-items-center p-4 text-center"><div><p className="text-7xl font-black text-indigo-600">404</p><h1 className="mt-4 text-3xl font-bold">Page not found</h1><Link className="btn-primary mt-6" to="/">Back to dashboard</Link></div></main>; }

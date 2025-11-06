import { useState } from 'react';
import { Link } from 'react-router-dom';
import StatusPill from '../../components/StatusPill.jsx';
import { shops } from '../../data/admin.js';

const AdminShops = () => {
  const [query, setQuery] = useState('');
  const filtered = shops.filter((shop) => shop.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-white">Shops</h1>
          <p className="mt-1 text-sm text-slate-400">Search, filter, and manage every activated shop.</p>
        </div>
        <div className="flex gap-3">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search shops"
            className="w-60 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm outline-none focus:border-primary"
          />
          <button className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300 hover:border-primary/60">
            Filters
          </button>
        </div>
      </header>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((shop) => (
          <Link
            key={shop.id}
            to={`/admin/shops/${shop.id}`}
            className="group rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:-translate-y-1 hover:border-primary/60"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white">{shop.name}</h3>
                <p className="mt-1 text-sm text-slate-400">{shop.address}</p>
              </div>
              <StatusPill tone={shop.expiresInDays < 14 ? 'warning' : 'active'}>
                {shop.expiresInDays}d left
              </StatusPill>
            </div>
            <div className="mt-4 flex items-center justify-between text-sm text-slate-400">
              <span>{shop.contact}</span>
              <span>{shop.customers} customers</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AdminShops;

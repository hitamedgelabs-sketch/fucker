import { useParams } from 'react-router-dom';
import { useState } from 'react';
import { shops } from '../../data/admin.js';
import StatusPill from '../../components/StatusPill.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

const AdminShopDetail = () => {
  const { shopId } = useParams();
  const shop = shops.find((item) => item.id === shopId) ?? shops[0];
  const [limit, setLimit] = useState(shop?.customers ?? 150);
  const [days, setDays] = useState(150);
  const [generatedKey, setGeneratedKey] = useState('');
  const { extendActivation } = useAuth();

  const handleSaveLimit = () => {
    // placeholder for API call
    alert(`Customer limit updated to ${limit}`);
  };

  const handleGenerateKey = () => {
    const key = Array.from({ length: 4 })
      .map(() => Math.random().toString(36).slice(2, 6).toUpperCase())
      .join('-');
    setGeneratedKey(key);
    extendActivation(days);
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-white">{shop.name}</h1>
          <p className="text-sm text-slate-400">{shop.address}</p>
        </div>
        <StatusPill tone={shop.expiresInDays < 14 ? 'warning' : 'active'}>
          {shop.expiresInDays} days remaining
        </StatusPill>
      </header>
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="text-lg font-semibold text-white">Shop profile</h2>
          <dl className="mt-4 space-y-4 text-sm text-slate-300">
            <div className="flex justify-between">
              <dt className="text-slate-400">Contact</dt>
              <dd>{shop.contact}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-400">Customers</dt>
              <dd>{shop.customers}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-400">Added</dt>
              <dd>{shop.addedAt}</dd>
            </div>
          </dl>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="text-lg font-semibold text-white">Customer limit</h2>
          <p className="mt-2 text-sm text-slate-400">
            Define how many customer accounts this shopkeeper can manage (max 1000).
          </p>
          <div className="mt-4 flex items-center gap-3">
            <input
              type="number"
              value={limit}
              onChange={(event) => setLimit(Number(event.target.value))}
              min={10}
              max={1000}
              className="w-32 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm outline-none focus:border-primary"
            />
            <button
              onClick={handleSaveLimit}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark"
            >
              Save
            </button>
          </div>
        </div>
      </section>
      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <h2 className="text-lg font-semibold text-white">Generate new product key</h2>
        <p className="mt-2 text-sm text-slate-400">
          Issue a fresh activation window or extend an expiring key. The new key will immediately
          invalidate the previous one.
        </p>
        <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end">
          <label className="flex flex-col text-sm text-slate-300">
            Expiry (days)
            <input
              type="number"
              value={days}
              min={30}
              max={365}
              onChange={(event) => setDays(Number(event.target.value))}
              className="mt-2 w-36 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-primary"
            />
          </label>
          <button
            onClick={handleGenerateKey}
            className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-dark"
          >
            Generate key
          </button>
          {generatedKey && (
            <div className="flex flex-1 items-center justify-between rounded-xl border border-primary/40 bg-primary/10 px-4 py-3 text-sm text-primary-light">
              <span>{generatedKey}</span>
              <button className="rounded-lg border border-primary/40 px-3 py-1 text-xs uppercase tracking-wide">
                Copy
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default AdminShopDetail;

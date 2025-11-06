import { useState } from 'react';
import { linkedShops } from '../../data/customer.js';

const CustomerShops = () => {
  const [code, setCode] = useState('');
  const [shops, setShops] = useState(linkedShops);

  const handleAdd = () => {
    if (!code) return;
    setShops((prev) => [
      ...prev,
      {
        id: `new-${Date.now()}`,
        name: `New Shop ${code.toUpperCase()}`,
        badge: 'Pending approval',
        offer: 'Awaiting activation',
        photo: 'https://images.unsplash.com/photo-1523475472560-d2df97ec485c?auto=format&fit=crop&w=400&q=80',
      },
    ]);
    setCode('');
  };

  const handleRemove = (id) => {
    setShops((prev) => prev.filter((shop) => shop.id !== id));
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-semibold text-white">My shops</h1>
        <p className="mt-2 text-sm text-slate-400">
          Manage the shops linked to your account. Remove inactive stores or add new ones with a shop code.
        </p>
      </header>
      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <h2 className="text-lg font-semibold text-white">Add a shop</h2>
        <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center">
          <input
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="Enter shop code"
            className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-primary"
          />
          <button
            onClick={handleAdd}
            className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-dark"
          >
            Link shop
          </button>
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {shops.map((shop) => (
          <article key={shop.id} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <div className="flex items-center gap-4">
              <img src={shop.photo} alt="" className="h-16 w-16 rounded-xl object-cover" />
              <div>
                <h3 className="text-lg font-semibold text-white">{shop.name}</h3>
                <p className="text-sm text-slate-400">{shop.offer}</p>
              </div>
            </div>
            <div className="mt-4 flex justify-between text-sm text-slate-400">
              <span>{shop.badge}</span>
              <button onClick={() => handleRemove(shop.id)} className="text-rose-300">
                Remove
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};

export default CustomerShops;

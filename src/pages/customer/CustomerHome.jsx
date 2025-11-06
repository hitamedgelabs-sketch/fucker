import { useState } from 'react';
import { catalog, linkedShops } from '../../data/customer.js';
import QuantityInput from '../../components/QuantityInput.jsx';

const CustomerHome = () => {
  const [activeShop, setActiveShop] = useState(linkedShops[0]);
  const [cart, setCart] = useState([]);

  const handleAdd = (product, quantity) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const subtotal = cart.reduce((total, item) => total + item.price * (Number(item.quantity) || 0), 0);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-semibold text-white">Welcome back</h1>
        <p className="mt-2 text-sm text-slate-400">
          Choose a shop to browse their catalog, update your cart, and send orders for approval.
        </p>
      </header>
      <section>
        <h2 className="text-lg font-semibold text-white">Linked shops</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {linkedShops.map((shop) => (
            <button
              key={shop.id}
              onClick={() => setActiveShop(shop)}
              className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition ${
                activeShop.id === shop.id
                  ? 'border-primary/50 bg-primary/10'
                  : 'border-slate-800 bg-slate-900/60 hover:border-primary/30'
              }`}
            >
              <img src={shop.photo} alt="" className="h-16 w-16 rounded-xl object-cover" />
              <div>
                <h3 className="text-lg font-semibold text-white">{shop.name}</h3>
                <p className="text-sm text-slate-400">{shop.offer}</p>
                <span className="mt-2 inline-flex rounded-full border border-emerald-500/40 bg-emerald-900/40 px-3 py-1 text-xs text-emerald-200">
                  {shop.badge}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
      <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Catalog — {activeShop.name}</h2>
            <span className="text-xs text-slate-400">Unit-aware quantities sync as base units</span>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {catalog.map((product) => (
              <article key={product.id} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
                <div className="flex items-center gap-4">
                  <img src={product.image} alt={product.name} className="h-20 w-20 rounded-xl object-cover" />
                  <div>
                    <h3 className="text-lg font-semibold text-white">{product.name}</h3>
                    <p className="text-sm text-slate-400">{product.unit}</p>
                    <p className="mt-2 text-sm text-white">
                      ${product.offer ?? product.price}{' '}
                      {product.offer && <span className="text-xs text-slate-400 line-through">${product.price}</span>}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between gap-4">
                  <QuantityInput unit={product.unit} onChange={(qty) => handleAdd(product, qty)} />
                  <button className="rounded-lg border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary-light">
                    Add
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
        <aside className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <header className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">Cart</h3>
            <span className="text-sm text-slate-400">{cart.length} items</span>
          </header>
          <ul className="mt-4 space-y-4 text-sm text-slate-300">
            {cart.map((item) => (
              <li key={item.id} className="flex justify-between">
                <span>
                  {item.name}
                  <span className="block text-xs text-slate-500">Qty: {item.quantity || 0}</span>
                </span>
                <span>${(item.price * (Number(item.quantity) || 0)).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center justify-between text-sm text-white">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <button className="mt-6 w-full rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-primary-dark">
            Send to shop
          </button>
        </aside>
      </section>
    </div>
  );
};

export default CustomerHome;

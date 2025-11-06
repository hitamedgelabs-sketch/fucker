import { useState } from 'react';
import { productUnits, products } from '../../data/shop.js';
import EmptyState from '../../components/EmptyState.jsx';

const ShopProducts = () => {
  const [search, setSearch] = useState('');
  const filtered = products.filter((product) => product.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-white">Products</h1>
          <p className="mt-2 text-sm text-slate-400">
            Maintain your catalog with base and offer pricing, supported units, and product media.
          </p>
        </div>
        <div className="flex gap-2">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products"
            className="w-72 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm outline-none focus:border-primary"
          />
          <button className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark">
            + New product
          </button>
        </div>
      </header>
      {filtered.length === 0 ? (
        <EmptyState
          title="No products yet"
          description="Add your first product to start selling. Choose the unit type to track inventory precisely."
          actionLabel="Create product"
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((product) => (
            <article
              key={product.id}
              className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 transition hover:-translate-y-1 hover:border-primary/60"
            >
              <div className="h-40 w-full overflow-hidden">
                <img src={product.image} alt={product.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="space-y-3 p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">{product.name}</h3>
                  <span className="rounded-full border border-slate-700 px-3 py-1 text-xs uppercase text-slate-300">
                    {product.unit}
                  </span>
                </div>
                <div className="text-sm text-slate-300">
                  <p>Base price: ${product.basePrice.toFixed(2)}</p>
                  {product.offerPrice && (
                    <p className="text-emerald-300">Offer price: ${product.offerPrice.toFixed(2)}</p>
                  )}
                </div>
                <div className="flex gap-2 text-xs text-slate-400">
                  <button className="rounded-lg border border-slate-700 px-3 py-1">Edit</button>
                  <button className="rounded-lg border border-rose-700/60 px-3 py-1 text-rose-300">Delete</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <h2 className="text-lg font-semibold text-white">Supported units</h2>
        <p className="mt-2 text-sm text-slate-400">
          All quantities sync in base units for API accuracy. Choose what makes sense for your inventory
          tracking.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {productUnits.map((unit) => (
            <span
              key={unit}
              className="rounded-full border border-slate-700 bg-slate-950 px-4 py-2 text-sm text-slate-200"
            >
              {unit}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ShopProducts;

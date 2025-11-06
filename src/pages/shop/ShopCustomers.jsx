import { useState } from 'react';
import { customers } from '../../data/shop.js';
import EmptyState from '../../components/EmptyState.jsx';
import StatusPill from '../../components/StatusPill.jsx';

const ShopCustomers = () => {
  const [limitReached, setLimitReached] = useState(false);
  const handleAddCustomer = () => {
    if (limitReached) {
      alert('Customer limit reached — contact admin to extend.');
      return;
    }
    setLimitReached(true);
    alert('Customer invited — PIN 2841 shared.');
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-white">Customers</h1>
          <p className="mt-2 text-sm text-slate-400">
            Generate PINs and share download links to onboard customers into your shop.
          </p>
        </div>
        <button
          onClick={handleAddCustomer}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark"
        >
          + Add customer
        </button>
      </header>
      {customers.length === 0 ? (
        <EmptyState
          title="No customers linked yet"
          description="Share your customer PIN to invite shoppers into your catalog."
          actionLabel="Share link"
          onAction={handleAddCustomer}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {customers.map((customer) => (
            <article key={customer.id} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">{customer.name}</h3>
                <StatusPill tone="active">Since {customer.since}</StatusPill>
              </div>
              <p className="mt-2 text-sm text-slate-400">Orders placed: {customer.orders}</p>
              <button className="mt-6 w-full rounded-lg border border-slate-700 py-2 text-sm text-slate-300 hover:border-primary/60">
                View profile
              </button>
            </article>
          ))}
        </div>
      )}
      {limitReached && (
        <div className="rounded-2xl border border-amber-700/60 bg-amber-900/40 p-6 text-sm text-amber-100">
          Customer limit reached. Contact your admin to increase capacity and continue onboarding.
        </div>
      )}
    </div>
  );
};

export default ShopCustomers;

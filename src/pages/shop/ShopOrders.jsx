import { useState } from 'react';
import { pendingOrders, approvedOrders, rejectedOrders } from '../../data/shop.js';
import StatusPill from '../../components/StatusPill.jsx';

const tabs = [
  { id: 'PENDING', label: 'Pending', data: pendingOrders },
  { id: 'APPROVED', label: 'Approved', data: approvedOrders },
  { id: 'REJECTED', label: 'Rejected', data: rejectedOrders },
];

const ShopOrders = () => {
  const [active, setActive] = useState('PENDING');

  const renderOrder = (order) => (
    <article key={order.id} className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-white">{order.customer}</h3>
          <p className="text-sm text-slate-400">Placed {order.placedAt}</p>
        </div>
        <StatusPill tone={order.status === 'PENDING' ? 'warning' : order.status === 'APPROVED' ? 'active' : 'danger'}>
          {order.status}
        </StatusPill>
      </header>
      <ul className="space-y-2 text-sm text-slate-300">
        {order.items.map((item, index) => (
          <li key={index} className="flex justify-between">
            <span>{item.name}</span>
            <span>
              {item.quantity} · {item.total}
            </span>
          </li>
        ))}
      </ul>
      <footer className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <span className="text-slate-400">Subtotal: {order.subtotal}</span>
        {order.status === 'PENDING' && (
          <div className="flex gap-2">
            <button className="rounded-lg border border-emerald-500/40 bg-emerald-900/40 px-4 py-2 text-sm font-semibold text-emerald-200">
              Approve
            </button>
            <button className="rounded-lg border border-rose-500/40 bg-rose-900/40 px-4 py-2 text-sm font-semibold text-rose-200">
              Reject
            </button>
          </div>
        )}
      </footer>
    </article>
  );

  const activeTab = tabs.find((tab) => tab.id === active);

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-white">Orders</h1>
          <p className="mt-2 text-sm text-slate-400">
            Approve or reject orders with instant updates sent back to customers and notifications.
          </p>
        </div>
        <div className="flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`rounded-full px-4 py-2 text-sm transition ${
                active === tab.id
                  ? 'bg-primary text-white'
                  : 'border border-slate-700 bg-slate-900 text-slate-300 hover:border-primary/40'
              }`}
            >
              {tab.label} ({tab.data.length})
            </button>
          ))}
        </div>
      </header>
      <div className="space-y-4">
        {activeTab.data.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 p-10 text-center text-slate-400">
            No orders in this state.
          </div>
        ) : (
          activeTab.data.map((order) => renderOrder(order))
        )}
      </div>
    </div>
  );
};

export default ShopOrders;

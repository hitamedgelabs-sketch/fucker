import { notifications, pendingOrders, approvedOrders, rejectedOrders } from '../../data/shop.js';
import StatusPill from '../../components/StatusPill.jsx';

const quickStats = [
  { label: 'Pending', value: pendingOrders.length, tone: 'warning' },
  { label: 'Approved today', value: approvedOrders.length, tone: 'active' },
  { label: 'Rejected today', value: rejectedOrders.length, tone: 'danger' },
];

const ShopHome = () => {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-semibold text-white">Today&apos;s overview</h1>
        <p className="mt-2 text-sm text-slate-400">
          Track orders that need action and review updates coming from your customers in real time.
        </p>
      </header>
      <section className="grid gap-4 md:grid-cols-3">
        {quickStats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <p className="text-sm text-slate-400">{stat.label}</p>
            <p className="mt-2 text-3xl font-semibold text-white">{stat.value}</p>
            <StatusPill tone={stat.tone}>
              {stat.label}
            </StatusPill>
          </div>
        ))}
      </section>
      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">Notifications</h2>
          <div className="flex gap-2 text-xs text-slate-400">
            <button className="rounded-full border border-slate-700 px-3 py-1">All</button>
            <button className="rounded-full border border-slate-700 px-3 py-1">Orders</button>
            <button className="rounded-full border border-slate-700 px-3 py-1">Customers</button>
          </div>
        </div>
        <ul className="mt-4 space-y-3">
          {notifications.map((notification) => (
            <li
              key={notification.id}
              className="flex items-start justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-4"
            >
              <div>
                <p className="text-sm text-white">{notification.message}</p>
                <p className="text-xs text-slate-400">{notification.timestamp}</p>
              </div>
              <span className="text-xs uppercase tracking-wide text-primary-light">{notification.kind}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default ShopHome;

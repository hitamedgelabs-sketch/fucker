import Sparkline from '../../components/Sparkline.jsx';
import { kpis, trends } from '../../data/admin.js';

const AdminDashboard = () => {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-semibold text-white">Dashboard</h1>
        <p className="mt-2 text-slate-400">
          Monitor shop activations, renewals, and order activity across the network in real time.
        </p>
      </header>
      <section className="grid gap-4 md:grid-cols-3">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-inner">
            <p className="text-sm uppercase tracking-wide text-slate-400">{kpi.label}</p>
            <p className="mt-2 text-3xl font-semibold text-white">{kpi.value}</p>
            <p className="mt-2 text-xs text-emerald-300">{kpi.delta}</p>
          </div>
        ))}
      </section>
      <section className="grid gap-6 lg:grid-cols-2">
        {trends.map((trend) => (
          <div key={trend.label} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">{trend.label}</h2>
              <span className="text-xs text-slate-400">Last 7 weeks</span>
            </div>
            <div className="mt-4">
              <Sparkline values={trend.values} />
            </div>
          </div>
        ))}
      </section>
      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <h2 className="text-lg font-semibold text-white">Renewal heatmap</h2>
        <p className="mt-2 text-sm text-slate-400">
          Upcoming activation expiries clustered by urgency. Ensure follow-up campaigns target the high
          risk segment first.
        </p>
        <div className="mt-6 grid grid-cols-7 gap-2">
          {Array.from({ length: 28 }).map((_, index) => (
            <div
              key={index}
              className={`h-12 rounded-lg border border-slate-800 ${
                index % 5 === 0
                  ? 'bg-emerald-600/40'
                  : index % 7 === 0
                  ? 'bg-amber-500/40'
                  : 'bg-slate-800/60'
              }`}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;

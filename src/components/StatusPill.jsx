const variants = {
  active: 'bg-emerald-900/40 text-emerald-200 border-emerald-700/60',
  warning: 'bg-amber-900/40 text-amber-200 border-amber-700/60',
  danger: 'bg-rose-900/40 text-rose-200 border-rose-700/60',
  info: 'bg-primary/20 text-primary-light border-primary/50',
};

const StatusPill = ({ tone = 'info', children }) => (
  <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium uppercase ${variants[tone]}`}>
    {children}
  </span>
);

export default StatusPill;

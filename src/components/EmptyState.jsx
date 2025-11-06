const EmptyState = ({ title, description, actionLabel, onAction }) => (
  <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 p-10 text-center text-slate-300">
    <h3 className="text-xl font-semibold text-white">{title}</h3>
    <p className="mt-2 text-sm text-slate-400">{description}</p>
    {actionLabel && (
      <button
        onClick={onAction}
        className="mt-6 rounded-lg border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary-light hover:bg-primary/20"
      >
        {actionLabel}
      </button>
    )}
  </div>
);

export default EmptyState;

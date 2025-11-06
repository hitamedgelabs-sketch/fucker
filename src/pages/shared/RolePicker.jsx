import { useNavigate } from 'react-router-dom';

const roles = [
  {
    role: 'shop',
    title: 'Shopkeeper',
    description: 'Activate your store, manage products, and process orders in real time.',
    accent: 'from-primary to-primary-light',
  },
  {
    role: 'customer',
    title: 'Customer',
    description: 'Browse catalogs, link to shops, and place unit-aware orders effortlessly.',
    accent: 'from-emerald-500 to-emerald-300',
  },
  {
    role: 'admin',
    title: 'Admin',
    description: 'Issue product keys, monitor shop performance, and control customer limits.',
    accent: 'from-amber-500 to-amber-300',
  },
];

const RolePicker = () => {
  const navigate = useNavigate();

  const handleChoose = (role) => {
    if (role === 'shop') {
      navigate('/activation');
      return;
    }
    navigate(`/auth/login?role=${role}`);
  };

  return (
    <div className="mx-auto max-w-6xl py-16">
      <div className="text-center mb-12">
        <p className="text-primary-light uppercase tracking-[0.3em] text-xs">Welcome to</p>
        <h1 className="mt-2 text-4xl font-bold text-white">Triad Commerce Platform</h1>
        <p className="mt-4 text-slate-300">
          Choose your path to start managing activations, shops, or your shopping journey.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {roles.map((role) => (
          <button
            key={role.role}
            onClick={() => handleChoose(role.role)}
            className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-left transition hover:-translate-y-1 hover:border-primary/60"
          >
            <div className={`absolute inset-0 opacity-20 bg-gradient-to-br ${role.accent}`} />
            <div className="relative">
              <p className="text-sm uppercase tracking-wider text-slate-400">{role.title}</p>
              <h3 className="mt-2 text-2xl font-semibold text-white">{role.description.split('.')[0]}.</h3>
              <p className="mt-4 text-sm text-slate-300">{role.description}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-primary-light">
                Enter <span aria-hidden>→</span>
              </span>
            </div>
          </button>
        ))}
      </div>
      <p className="mt-10 text-center text-xs text-slate-500">
        Need a product key? Contact your administrator to get started.
      </p>
    </div>
  );
};

export default RolePicker;

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [role, setRole] = useState('customer');
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    login(role);
    navigate(`/${role}`);
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center gap-16 py-16 text-white lg:flex-row">
      <div className="lg:w-1/2">
        <p className="text-sm uppercase tracking-[0.3em] text-primary-light">Create account</p>
        <h1 className="mt-3 text-4xl font-bold">Join the network</h1>
        <p className="mt-4 text-slate-300">
          Admins can onboard new shops, shopkeepers can run their catalog, and customers can connect to
          their favorite stores. Choose a role to begin.
        </p>
        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {['admin', 'shop', 'customer'].map((option) => (
            <button
              key={option}
              onClick={() => setRole(option)}
              className={`rounded-xl border px-4 py-3 text-sm capitalize transition ${
                role === option
                  ? 'border-primary bg-primary/20 text-primary-light'
                  : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-primary/40'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-8 shadow-xl lg:w-1/2">
        <div className="space-y-5">
          <label className="block text-sm">
            <span className="text-slate-400">Full name</span>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 outline-none focus:border-primary"
              placeholder="Your name"
            />
          </label>
          <label className="block text-sm">
            <span className="text-slate-400">Email</span>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              type="email"
              required
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 outline-none focus:border-primary"
              placeholder="you@example.com"
            />
          </label>
          <label className="block text-sm">
            <span className="text-slate-400">Password</span>
            <input
              name="password"
              value={form.password}
              onChange={handleChange}
              type="password"
              required
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 outline-none focus:border-primary"
              placeholder="••••••••"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-white transition hover:bg-primary-dark"
          >
            Create account
          </button>
          <p className="text-right text-sm text-slate-400">
            Already have an account?{' '}
            <button type="button" onClick={() => navigate('/auth/login')} className="text-primary-light">
              Sign in
            </button>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Register;

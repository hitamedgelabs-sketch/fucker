import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

const Login = () => {
  const navigate = useNavigate();
  const { search } = useLocation();
  const query = new URLSearchParams(search);
  const initialRole = query.get('role') ?? 'admin';
  const [role, setRole] = useState(initialRole);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = (event) => {
    event.preventDefault();
    setLoading(true);
    setTimeout(() => {
      login(role === 'shop' ? 'shop' : role);
      navigate(`/${role === 'shop' ? 'shop' : role}`);
    }, 600);
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center gap-12 py-16 text-white lg:flex-row">
      <div className="space-y-4 lg:w-1/2">
        <h1 className="text-4xl font-bold">Welcome back</h1>
        <p className="text-slate-300">
          Sign in to access your dashboard. Use the role tabs to jump between admin, shopkeeper, and
          customer experiences.
        </p>
        <div className="flex gap-2">
          {['admin', 'shop', 'customer'].map((option) => (
            <button
              key={option}
              onClick={() => setRole(option)}
              className={`flex-1 rounded-full border px-4 py-2 text-sm capitalize transition ${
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
            <span className="text-slate-400">Email</span>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              required
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 outline-none focus:border-primary"
              placeholder="you@example.com"
            />
          </label>
          <label className="block text-sm">
            <span className="text-slate-400">Password</span>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              required
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 outline-none focus:border-primary"
              placeholder="••••••••"
            />
          </label>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-primary/60"
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
          <div className="flex items-center justify-between text-sm text-slate-400">
            <button type="button" onClick={() => navigate('/auth/forgot-password')} className="hover:text-primary-light">
              Forgot password?
            </button>
            <button type="button" onClick={() => navigate('/auth/register')} className="hover:text-primary-light">
              Create account
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Login;

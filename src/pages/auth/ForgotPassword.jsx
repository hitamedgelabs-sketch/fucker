import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center gap-16 py-16 text-white lg:flex-row">
      <div className="space-y-4 lg:w-1/2">
        <h1 className="text-4xl font-bold">Reset password</h1>
        <p className="text-slate-300">
          Enter the email associated with your account. We’ll send a secure reset link so you can get
          back to managing your shop or placing orders quickly.
        </p>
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
          <button
            type="submit"
            className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-white transition hover:bg-primary-dark"
          >
            Send reset link
          </button>
          {sent && (
            <div className="rounded-lg border border-emerald-500/40 bg-emerald-900/40 px-4 py-3 text-sm text-emerald-100">
              Check your inbox for the reset instructions. The link expires in 15 minutes.
            </div>
          )}
          <button type="button" onClick={() => navigate('/auth/login')} className="text-sm text-primary-light">
            Back to sign in
          </button>
        </div>
      </form>
    </div>
  );
};

export default ForgotPassword;

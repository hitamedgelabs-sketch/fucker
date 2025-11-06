import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

const Activation = () => {
  const [key, setKey] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const { extendActivation, login } = useAuth();

  const handleVerify = (event) => {
    event.preventDefault();
    if (key.trim().length !== 16) {
      setError('Product key must be 16 characters.');
      return;
    }
    setError('');
    setSuccess(true);
    extendActivation(150);
    setTimeout(() => {
      login('shop');
      navigate('/auth/login?role=shop');
    }, 900);
  };

  return (
    <div className="mx-auto max-w-xl py-16 text-white">
      <h1 className="text-4xl font-bold">Activate your shop</h1>
      <p className="mt-3 text-slate-300">
        Enter the 16-character product key issued by your admin to unlock shop management for 150 days.
      </p>
      <form onSubmit={handleVerify} className="mt-8 space-y-4">
        <label className="block">
          <span className="text-sm text-slate-300">Product Key</span>
          <input
            value={key}
            onChange={(e) => setKey(e.target.value.toUpperCase())}
            placeholder="XXXX-XXXX-XXXX-XXXX"
            className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 tracking-[0.5em] text-center text-lg uppercase outline-none focus:border-primary"
            maxLength={16}
          />
        </label>
        {error && <p className="text-sm text-rose-300">{error}</p>}
        {success && (
          <div className="rounded-lg border border-emerald-500/40 bg-emerald-900/40 px-4 py-3 text-sm text-emerald-100">
            Key verified! Redirecting you to sign in.
          </div>
        )}
        <button
          type="submit"
          className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-white transition hover:bg-primary-dark"
        >
          Verify & Continue
        </button>
      </form>
      <p className="mt-8 text-sm text-slate-400">
        Need help? Contact support or resend the activation email.
      </p>
    </div>
  );
};

export default Activation;

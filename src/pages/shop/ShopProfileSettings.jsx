import { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import StatusPill from '../../components/StatusPill.jsx';

const ShopProfileSettings = () => {
  const { activation } = useAuth();
  const [form, setForm] = useState({
    name: 'Bodega Central',
    address: '123 Market St, Brooklyn, NY',
    contact: 'hello@bodegacentral.com',
    dailyOffer: 'Half-price cold brew after 4 PM',
    statusText: 'Open — accepting instant orders',
  });

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    alert('Profile saved');
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-white">Profile & Settings</h1>
          <p className="text-sm text-slate-400">
            Update your shop branding, contact information, and daily offers.
          </p>
        </div>
        <StatusPill tone={activation.isExpired ? 'danger' : 'active'}>
          {activation.isExpired ? 'Key expired — read-only mode' : 'Active' }
        </StatusPill>
      </header>
      <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm text-slate-300">
            Shop name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-primary"
              disabled={activation.isExpired}
            />
          </label>
          <label className="text-sm text-slate-300">
            Contact email
            <input
              name="contact"
              type="email"
              value={form.contact}
              onChange={handleChange}
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-primary"
              disabled={activation.isExpired}
            />
          </label>
        </div>
        <label className="text-sm text-slate-300">
          Address
          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-primary"
            disabled={activation.isExpired}
          />
        </label>
        <label className="text-sm text-slate-300">
          Daily offer
          <textarea
            name="dailyOffer"
            value={form.dailyOffer}
            onChange={handleChange}
            rows={3}
            className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-primary"
            disabled={activation.isExpired}
          />
        </label>
        <label className="text-sm text-slate-300">
          Status text
          <input
            name="statusText"
            value={form.statusText}
            onChange={handleChange}
            className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-primary"
            disabled={activation.isExpired}
          />
        </label>
        <button
          type="submit"
          disabled={activation.isExpired}
          className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-slate-700"
        >
          Save profile
        </button>
      </form>
      {activation.isExpired && (
        <div className="rounded-2xl border border-rose-700/60 bg-rose-900/40 p-6 text-sm text-rose-200">
          Product and order management are locked. Contact your admin to renew the activation key.
        </div>
      )}
    </div>
  );
};

export default ShopProfileSettings;

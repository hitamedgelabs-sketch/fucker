import { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';

const AdminProfile = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user?.name ?? '',
    email: 'admin@triadcommerce.io',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    alert('Profile updated');
  };

  return (
    <div className="max-w-3xl space-y-8">
      <header>
        <h1 className="text-3xl font-semibold text-white">Profile</h1>
        <p className="mt-2 text-sm text-slate-400">
          Update your contact information and change your password. Changes apply across all admin
          consoles.
        </p>
      </header>
      <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm text-slate-300">
            Full name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-primary"
            />
          </label>
          <label className="text-sm text-slate-300">
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-primary"
            />
          </label>
        </div>
        <hr className="border-slate-800" />
        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm text-slate-300">
            New password
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-primary"
            />
          </label>
          <label className="text-sm text-slate-300">
            Confirm password
            <input
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-primary"
            />
          </label>
        </div>
        <button
          type="submit"
          className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-dark"
        >
          Save changes
        </button>
      </form>
    </div>
  );
};

export default AdminProfile;

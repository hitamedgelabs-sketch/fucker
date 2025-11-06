import { useState } from 'react';

const CustomerProfile = () => {
  const [form, setForm] = useState({
    name: 'Jessie Rivera',
    address: '87 Grove St, Brooklyn, NY',
    phone: '+1 (347) 555-8123',
    email: 'jessie@example.com',
  });
  const [photo, setPhoto] = useState('https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80');

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPhoto(url);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    alert('Profile saved');
  };

  return (
    <div className="max-w-3xl space-y-8">
      <header>
        <h1 className="text-3xl font-semibold text-white">Profile</h1>
        <p className="mt-2 text-sm text-slate-400">
          Keep your contact details current so shopkeepers can reach you about orders.
        </p>
      </header>
      <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="flex flex-col items-center gap-4 md:flex-row md:items-start">
          <img src={photo} alt="" className="h-24 w-24 rounded-full object-cover" />
          <label className="text-sm text-slate-300">
            Update photo
            <input type="file" onChange={handleUpload} className="mt-2 text-sm text-slate-400" />
          </label>
        </div>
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
        <label className="text-sm text-slate-300">
          Phone
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-primary"
          />
        </label>
        <label className="text-sm text-slate-300">
          Address
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            rows={3}
            className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-primary"
          />
        </label>
        <button
          type="submit"
          className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-dark"
        >
          Save profile
        </button>
      </form>
    </div>
  );
};

export default CustomerProfile;

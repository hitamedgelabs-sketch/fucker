import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import ActivationBanner from '../components/ActivationBanner.jsx';

const shopLinks = [
  { to: '/shop/home', label: 'Home' },
  { to: '/shop/products', label: 'Products' },
  { to: '/shop/customers', label: 'Customers' },
  { to: '/shop/orders', label: 'Orders' },
  { to: '/shop/profile-settings', label: 'Profile & Settings' },
];

const ShopLayout = () => {
  const { user, logout, activation } = useAuth();
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <ActivationBanner activation={activation} />
      <div className="flex">
        <aside className="w-64 bg-slate-950/80 border-r border-slate-800 hidden lg:block">
          <div className="p-6">
            <h2 className="text-xl font-semibold">{user?.name}</h2>
            <p className="text-sm text-slate-400">Shopkeeper</p>
          </div>
          <nav className="px-4 space-y-2">
            {shopLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                    isActive
                      ? 'bg-primary/20 text-primary-light'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <button
            onClick={logout}
            className="m-4 mt-10 w-[calc(100%-2rem)] rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800"
          >
            Logout
          </button>
        </aside>
        <main className="flex-1 p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default ShopLayout;

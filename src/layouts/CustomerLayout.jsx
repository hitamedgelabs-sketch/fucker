import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const customerLinks = [
  { to: '/customer/home', label: 'Home' },
  { to: '/customer/shops', label: 'My Shops' },
  { to: '/customer/profile', label: 'Profile' },
];

const CustomerLayout = () => {
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <div className="flex flex-col lg:flex-row">
        <aside className="lg:w-64 bg-slate-950/80 border-b lg:border-b-0 lg:border-r border-slate-800">
          <div className="p-6">
            <h2 className="text-xl font-semibold">Customer</h2>
            <p className="text-sm text-slate-400">{user?.name}</p>
          </div>
          <nav className="px-4 pb-4 flex lg:block gap-2">
            {customerLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex-1 text-center lg:text-left px-4 py-2 rounded-lg transition ${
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
            className="m-4 mb-6 lg:mt-10 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800"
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

export default CustomerLayout;

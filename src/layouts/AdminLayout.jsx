import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const adminLinks = [
  { to: '/admin/dashboard', label: 'Dashboard' },
  { to: '/admin/shops', label: 'Shops' },
  { to: '/admin/profile', label: 'Profile' },
];

const AdminLayout = () => {
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <div className="flex">
        <aside className="w-64 bg-slate-950/80 backdrop-blur border-r border-slate-800 hidden lg:block">
          <div className="p-6">
            <h1 className="text-xl font-semibold">Admin Console</h1>
            <p className="text-sm text-slate-400 mt-1">{user?.name}</p>
          </div>
          <nav className="px-4 space-y-2">
            {adminLinks.map((link) => (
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

export default AdminLayout;

import { Route, Routes, Navigate } from 'react-router-dom';
import RolePicker from './pages/shared/RolePicker.jsx';
import Activation from './pages/shared/Activation.jsx';
import Login from './pages/auth/Login.jsx';
import Register from './pages/auth/Register.jsx';
import ForgotPassword from './pages/auth/ForgotPassword.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import AdminLayout from './layouts/AdminLayout.jsx';
import ShopLayout from './layouts/ShopLayout.jsx';
import CustomerLayout from './layouts/CustomerLayout.jsx';
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import AdminShops from './pages/admin/AdminShops.jsx';
import AdminShopDetail from './pages/admin/AdminShopDetail.jsx';
import AdminProfile from './pages/admin/AdminProfile.jsx';
import ShopHome from './pages/shop/ShopHome.jsx';
import ShopProducts from './pages/shop/ShopProducts.jsx';
import ShopCustomers from './pages/shop/ShopCustomers.jsx';
import ShopOrders from './pages/shop/ShopOrders.jsx';
import ShopProfileSettings from './pages/shop/ShopProfileSettings.jsx';
import CustomerHome from './pages/customer/CustomerHome.jsx';
import CustomerShops from './pages/customer/CustomerShops.jsx';
import CustomerProfile from './pages/customer/CustomerProfile.jsx';
import { useAuth } from './context/AuthContext.jsx';

const App = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <Routes>
        <Route path="/" element={user ? <Navigate to={`/${user.role}`} replace /> : <RolePicker />} />
        <Route path="/activation" element={<Activation />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />
        <Route path="/auth/forgot-password" element={<ForgotPassword />} />

        <Route element={<ProtectedRoute allow="admin" />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="shops" element={<AdminShops />} />
            <Route path="shops/:shopId" element={<AdminShopDetail />} />
            <Route path="profile" element={<AdminProfile />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute allow="shop" />}>
          <Route path="/shop" element={<ShopLayout />}>
            <Route index element={<Navigate to="home" replace />} />
            <Route path="home" element={<ShopHome />} />
            <Route path="products" element={<ShopProducts />} />
            <Route path="customers" element={<ShopCustomers />} />
            <Route path="orders" element={<ShopOrders />} />
            <Route path="profile-settings" element={<ShopProfileSettings />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute allow="customer" />}>
          <Route path="/customer" element={<CustomerLayout />}>
            <Route index element={<Navigate to="home" replace />} />
            <Route path="home" element={<CustomerHome />} />
            <Route path="shops" element={<CustomerShops />} />
            <Route path="profile" element={<CustomerProfile />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

export default App;

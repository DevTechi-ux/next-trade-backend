import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './components/auth/ForgotPassword';
import ProtectedRoute from './components/ProtectedRoute';
import AdminLayout from './layout/AdminLayout';
import UserLayout from'./layout/UserLayout';
import Dashboard  from './pages/Admin/Dashbaord'
import Order from './pages/Admin/Order'
import Position from './pages/Admin/Position';
import MarketWatch from './pages/Admin/MarketWatch';
import Updates from './pages/Admin/Updates';
import Coins from './pages/Admin/Coins';
import Users from './pages/Admin/Users';
import ActLedger from './pages/Admin/ActLedger';
import Accounts from './pages/Admin/Accounts';
import PayInOut from './pages/Admin/PayinOut';
import Market from './pages/User/Market';
import Funds from './pages/User/Fund';
import Orders from './pages/User/Order';
import Positions from './pages/User/Position';
import UserAccounts from './pages/User/Account';
import OptionChain from './components/User/Modals/OptionChain';
import LedgerPage from './components/User/Modals/LedgerPage';
import MarginPage from './components/User/Modals/Margin';
import ScriptSettings from './components/User/Modals/ScriptSetting';
import Reports from './components/User/Modals/Reports';
import ChangePasswords from './components/User/Modals/ChangePasswords';
import Binary from './pages/User/Binary';

function AppRoutes() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        
        {/* Protected admin route */}
        <Route element={<ProtectedRoute requiredRole="admin" />}>
          <Route path="/admin/*" element={<AdminLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="marketwatch" element={<MarketWatch />} />
            <Route path="orders" element={<Order />} />
            <Route path="position" element={<Position />} />
            <Route path="update" element={<Updates />} />
            <Route path="coins" element={<Coins />} />
            <Route path="users" element={<Users />} />
            <Route path="accounts" element={<Accounts />} />
            <Route path="ledger" element={<ActLedger />} />
            <Route path="transactions" element={<PayInOut />} />
            {/* Add a catch-all route to redirect to dashboard for any unknown admin routes */}
            <Route path="*" element={<Navigate to="dashboard" replace />} />
          </Route>
        </Route>
        
        {/* Protected user route */}
        <Route element={<ProtectedRoute requiredRole="user" />}>
          <Route path="/user/*" element={<UserLayout />}>
            <Route index element={<Navigate to="market" replace />} />
            <Route path="market" element={<Market />} />
            <Route path="binary" element={<Binary />} />
            <Route path="orders" element={<Orders />} />
            <Route path="positions" element={<Positions />} />
            <Route path="account" element={<UserAccounts />} />
            <Route path="funds" element={<Funds />} />
            <Route path="ledger" element={<LedgerPage />} />
            <Route path="margin" element={<MarginPage />} />
            <Route path="script-setting" element={<ScriptSettings />} />
            <Route path="reports" element={<Reports />} />
            <Route path="change-password" element={<ChangePasswords />} />
            {/* Add a catch-all route to redirect to market for any unknown user routes */}
            <Route path="*" element={<Navigate to="market" replace />} />
          </Route>
        </Route>
        
        <Route path="/option-chain" element={<OptionChain />} />

        {/* Redirect root to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Catch all other routes and redirect to login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </AuthProvider>
  );
}

export default AppRoutes;

import { useState, Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from '../components/Shared/Slidebar';
import Navbar from '../components/Shared/Navbar';

const Dashboard = lazy(() => import('../pages/Admin/Dashbaord'));
const Users = lazy(() => import('../pages/Admin/Users'));
const Accounts = lazy(() => import('../pages/Admin/Accounts'));
const ActLedger = lazy(() => import('../pages/Admin/ActLedger'));
const PayinOut = lazy(() => import('../pages/Admin/PayinOut'));
const Order = lazy(() => import('../pages/Admin/Order'));
const Position = lazy(() => import('../pages/Admin/Position'));
const Coins = lazy(() => import('../pages/Admin/Coins'));
const Updates = lazy(() => import('../pages/Admin/Updates'));
const MarketWatch = lazy(() => import('../pages/Admin/MarketWatch'));

const AdminLayout = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
        
  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <div className="flex">
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        toggleSidebar={toggleSidebar}
      />
      <div
        className={`flex-1 flex flex-col overflow-hidden h-screen ${
          isSidebarCollapsed ? 'ml-20' : 'ml-64'
        } transition-all duration-300 ease-in-out`}
      >
        <div className="sticky top-0 z-10">
          <Navbar toggleSidebar={toggleSidebar} />
        </div>
        <main className="flex-1 overflow-y-auto overflow-x-auto">
          <Suspense fallback={<div>Loading...</div>}>
            <Routes>
              <Route index element={<Dashboard />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="marketwatch" element={<MarketWatch />} />
              <Route path="orders" element={<Order />} />
              <Route path="position" element={<Position />} />
              <Route path="update" element={<Updates />} />
              <Route path="coins" element={<Coins />} />
              <Route path="users" element={<Users />} />
              <Route path="accounts" element={<Accounts />} />
              <Route path="ledger" element={<ActLedger />} />
              <Route path="transactions" element={<PayinOut />} />
              <Route path="*" element={<Navigate to="dashboard" replace />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
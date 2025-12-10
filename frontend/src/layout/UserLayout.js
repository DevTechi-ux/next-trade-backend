import { useState, Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import UserSidebar from '../components/Shared/UserSidebar';
import UserNavbar from '../components/Shared/UserNavbar';

const Market = lazy(() => import('../pages/User/Market'));
const Order = lazy(() => import('../pages/User/Order'));
const Position = lazy(() => import('../pages/User/Position'));
const Account = lazy(() => import('../pages/User/Account'));
const Fund = lazy(() => import('../pages/User/Fund'));
const Binary = lazy(() => import('../pages/User/Binary'));

const UserLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex h-screen ">
      <UserSidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      <div
        className={`flex-1 flex flex-col overflow-hidden ${
          isSidebarOpen ? 'ml-64' : 'ml-20'
        } transition-all duration-300`}
      >
        <UserNavbar toggleSidebar={toggleSidebar} />

        <main className="flex-1 overflow-y-auto p-4 bg-gray-900">
          <Suspense fallback={<div>Loading...</div>}>
            <Routes>
              <Route index element={<Navigate to="market" replace />} />
              <Route path="market" element={<Market />} />
              <Route path="binary" element={<Binary />} />
              <Route path="orders" element={<Order />} />
              <Route path="positions" element={<Position />} />
              <Route path="account" element={<Account />} />
              <Route path="funds" element={<Fund />} />
              <Route path="ledger" element={<div>Ledger</div>} />
              <Route path="margin" element={<div>Margin</div>} />
              <Route path="script-setting" element={<div>Script Settings</div>} />
              <Route path="reports" element={<div>Reports</div>} />
              <Route path="change-password" element={<div>Change Password</div>} />
              <Route path="*" element={<Navigate to="market" replace />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </div>
  );
};

export default UserLayout;

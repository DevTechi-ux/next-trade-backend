import { NavLink } from 'react-router-dom';
import { FaChartLine, FaTachometerAlt, FaClipboardList, FaExchangeAlt, FaSync, FaCoins, FaUsers, FaBook, FaUserTie, FaMoneyBillWave } from 'react-icons/fa';

const Sidebar = ({ isCollapsed, toggleSidebar }) => {
  const menuItems = [
    { name: 'DASHBOARD', path: '/admin/dashboard', icon: <FaTachometerAlt size={18} /> },
    { name: 'MARKETWATCH', path: '/admin/marketwatch', icon: <FaChartLine size={18} /> },
    { name: 'ORDERS', path: '/admin/orders', icon: <FaClipboardList size={18} /> },
    { name: 'POSITION', path: '/admin/position', icon: <FaExchangeAlt size={18} /> },
    { name: 'UPDATE', path: '/admin/update', icon: <FaSync size={18} /> },
    // { name: 'COINS', path: '/admin/coins', icon: <FaCoins size={18} /> },
    { name: 'USERS', path: '/admin/users', icon: <FaUsers size={18} /> },
    { name: 'ACT LEDGER', path: '/admin/ledger', icon: <FaBook size={18} /> },
    { name: 'ACCOUNTS', path: '/admin/accounts', icon: <FaUserTie size={18} /> },
    { name: 'PAYIN-OUT', path: '/admin/transactions', icon: <FaMoneyBillWave size={18} /> }
  ];

  return (
    <aside
      className={`bg-gray-800 text-gray-300 h-screen fixed left-0 top-0 transition-all duration-300 ease-in-out z-20 shadow-lg ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="flex items-center justify-center h-20 border-b border-gray-700 relative">
        {isCollapsed ? (
          <span className="text-2xl font-extrabold text-white">EG</span>
        ) : (
          <span className="text-2xl font-extrabold text-white">EASY GROW</span>
        )}
        {/* <button onClick={toggleSidebar} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 bg-gray-700 hover:bg-gray-600 text-white rounded-full p-1">
        </button> */}
      </div>
      <nav className="flex-1 px-4 py-6 overflow-y-auto">
        <ul className="space-y-3">
          {menuItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center p-3 rounded-lg transition-all duration-200 hover:bg-gray-700 hover:text-white group ${
                    isActive ? 'bg-blue-600 text-white shadow-md' : ''
                  }`
                }
                title={isCollapsed ? item.name : ''}
              >
                <span className="flex-shrink-0 w-6 h-6">{item.icon}</span>
                {!isCollapsed && <span className="ml-4 font-medium tracking-wider">{item.name}</span>}
                {!isCollapsed && (
                  <span className="absolute left-full rounded-md px-2 py-1 ml-6 bg-gray-800 text-sm invisible opacity-20 -translate-x-3 transition-all group-hover:visible group-hover:opacity-100 group-hover:translate-x-0">
                    {item.name}
                  </span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
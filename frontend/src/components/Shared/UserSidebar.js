import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  FaTachometerAlt,
  FaUser,
  FaShieldAlt,
  FaCog,
  FaChartBar,
} from 'react-icons/fa';

const UserSidebar = ({ isOpen, toggleSidebar }) => {
  const [isMastersOpen, setMastersOpen] = useState(false);

  const toggleMasters = () => {
    setMastersOpen(!isMastersOpen);
  };

  const navItems = [
    {
      to: '/user/market',
      icon: <FaChartBar className="text-lg" />,
      text: 'Market',
    },
    {
      to: '/user/binary',
      icon: <FaChartBar className="text-lg" />,
      text: 'Binary',
    },
    {
      to: '/user/orders',
      icon: <FaUser className="text-lg" />,
      text: 'Orders',
    },
    {
      to: '/user/positions',
      icon: <FaTachometerAlt className="text-lg" />,
      text: 'Positions',
    },
    {
      to: '/user/account',
      icon: <FaShieldAlt className="text-lg" />,
      text: 'Accounts',
    },
    {
      to: '/user/funds',
      icon: <FaCog className="text-lg" />,
      text: 'Funds',
    },
  ];

  return (
    <div
      className={`${
        isOpen ? 'w-64' : 'w-20'
      } bg-gray-800 text-white transition-all duration-300 ease-in-out fixed h-full`}
    >
      <div className="p-4 flex items-center justify-between border-b border-gray-700">
        {isOpen && <h1 className="text-xl font-bold">Easy Grow</h1>}
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg hover:bg-gray-700"
          aria-label={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          {isOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM9 15a1 1 0 100 2h6a1 1 0 100-2H9z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </button>
      </div>
      <nav className="mt-6">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center px-6 py-3 text-gray-300 hover:bg-gray-700 ${
                isActive ? 'bg-gray-700' : ''
              } ${isOpen ? 'justify-start' : 'justify-center'}`
            }
          >
            <span className="mr-3">{item.icon}</span>
            {isOpen && <span>{item.text}</span>}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default UserSidebar;

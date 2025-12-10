import { useContext, useState, useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { FaBars, FaUserCircle } from 'react-icons/fa';

const Navbar = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="bg-gray-800 text-white shadow-md">
      <div className="max-w-full mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center">
          {/* <button onClick={toggleSidebar} className="text-white focus:outline-none mr-4">
            <FaBars size={24} />
          </button> */}
          <h1 className="text-2xl font-bold">User Dashboard</h1>
        </div>

        <div className="flex items-center space-x-4">
          <span className="text-lg font-medium">{time.toLocaleTimeString([], { hour12: false })}</span>
          <div className="flex items-center space-x-2">
            <FaUserCircle size={28} />
            <span className="hidden md:inline">{user?.email}</span>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
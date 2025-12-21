import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import UserDetails from '../../components/Admin/UserDetails';
import { useAuth } from '../../contexts/AuthContext';

const Position = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  // Sample data - replace with actual API data
  const positions = [
    { id: 1, symbol: 'NIFTY', qty: 50, avgPrice: 18250.50, ltp: 18320.75, pnl: 3502.50, pnlPercent: 1.92, action: 'Square Off' },
    { id: 2, symbol: 'BANKNIFTY', qty: 25, avgPrice: 41250.25, ltp: 41500.50, pnl: 6256.25, pnlPercent: 1.52, action: 'Square Off' },
    { id: 3, symbol: 'RELIANCE', qty: 10, avgPrice: 2450.75, ltp: 2435.25, pnl: -155.00, pnlPercent: -0.63, action: 'Square Off' },
  ];

  // Filter positions based on search term
  const filteredPositions = positions.filter(position =>
    Object.values(position).some(
      val => String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Main Content */}

        <div className="flex-1">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <h1 className="text-2xl font-bold">Positions</h1>
            <div className="relative w-full md:w-64 mt-4 md:mt-0">
          
            </div>
          </div>
          <div className="min-h-screen  text-white px-6 py-6">

            {/* ======= TOP CARDS ======= */}
            <div className="flex items-center gap-6">

              {/* USER CARD */}
              <div className="bg-[#1b2a38] p-5 rounded-xl w-[200px] shadow">
                <p className="text-sm opacity-70">User</p>
                <h1 className="text-2xl font-bold mt-1">{user.name} / {user.id}</h1>
              </div>

              {/* OPEN PNL */}
              <div className="bg-[#1b2a38] p-5 rounded-xl w-[200px] shadow">
                <p className="text-sm opacity-70">Open PNL:</p>
                <h1 className="text-3xl font-bold mt-1">0</h1>
              </div>

              {/* CURRENT WEEK PNL */}
              <div className="bg-[#1b2a38] p-5 rounded-xl w-[220px] shadow">
                <p className="text-sm opacity-70">Current Week PNL:</p>
                <h1 className="text-3xl font-bold mt-1">0.00</h1>
              </div>

            </div>

            {/* Divider */}
            <div className="border-b border-gray-700 my-6"></div>

            {/* ======= BUTTON TABS ======= */}
            <div className="flex items-center gap-6">
              <button className="bg-[#1b2a38] px-6 py-3 rounded-lg text-white shadow">
                User Combine Position
              </button>

              <button className="bg-[#1b2a38] px-6 py-3 rounded-lg text-white shadow">
                Open Position
              </button>

              <button className="bg-[#1b2a38] px-6 py-3 rounded-lg text-white shadow">
                Active Trades
              </button>

              <button className="bg-[#1b2a38] px-6 py-3 rounded-lg text-white shadow">
                Close Position
              </button>
            </div>

            {/* ======= SEARCH BAR ======= */}
            <div className="mt-10 w-[350px] relative">
              <FaSearch className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search for Userid or Script"
                className="bg-[#1b2a38] pl-10 pr-4 py-3 rounded-lg w-full text-white placeholder-gray-400 focus:ring-2 ring-blue-500 outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* ======= EMPTY STATE ======= */}
            <p className="mt-6 text-gray-400">No Open Position available.</p>

            {/* ======= PAGINATION ======= */}
            <div className="flex items-center gap-4 mt-6">
              <span className="text-gray-300">Page 1 of 0</span>

              <button className="bg-[#1b2a38] px-6 py-2 rounded-lg shadow">
                Previous
              </button>

              <button className="bg-[#1b2a38] px-6 py-2 rounded-lg shadow">
                Next
              </button>
            </div>
          </div>

        </div>
        {/* Right Sidebar - User Details */}
        <div className="w-full md:w-80 flex-shrink-0">
          <UserDetails />
        </div>
      </div>
    </div>

  );
};

export default Position;
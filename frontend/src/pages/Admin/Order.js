import React, { useState } from 'react';
import { FaSearch, FaSort, FaSortUp, FaSortDown } from 'react-icons/fa';
import UserDetails from '../../components/Admin/UserDetails';
import { useAuth } from '../../contexts/AuthContext';

const Order = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage] = useState(10);

  // Sample orders (replace with API data)
  const orders = [];

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return <FaSort className="inline ml-1 text-gray-400" />;
    if (sortConfig.direction === 'asc') return <FaSortUp className="inline ml-1" />;
    return <FaSortDown className="inline ml-1" />;
  };

  const filteredOrders = orders.filter(order =>
    Object.values(order).some(
      val => String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const sortedOrders = [...filteredOrders].sort((a, b) => {
    if (sortConfig.key) {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
    }
    return 0;
  });

  // Pagination
  const indexOfLastOrder = currentPage * rowsPerPage;
  const indexOfFirstOrder = indexOfLastOrder - rowsPerPage;
  const currentOrders = sortedOrders.slice(indexOfFirstOrder, indexOfLastOrder);
  const totalPages = Math.ceil(sortedOrders.length / rowsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="flex flex-col md:flex-row gap-6">

        {/* Main Content */}
        <div className="flex-1">

          {/* ============================
              🔵 TOP SUMMARY HEADER ADDED
          ============================ */}
          <div className="w-full">

            {/* Orders Title */}
            <h1 className="text-3xl font-semibold mb-6">Orders</h1>

            {/* TOP SUMMARY ROW */}
            <div className="flex items-center justify-between gap-6">

              {/* LEFT CARDS */}
              <div className="flex items-center gap-6">

                {/* Username Card */}
                <div className="bg-gray-800 p-6 rounded-xl w-[340px] ">
                  <p className="text-sm opacity-80 mb-1">Username / Userid</p>
                  <h2 className="text-xl font-semibold leading-tight">
                    {user.name} / {user.id}
                  </h2>
                  <p className="mt-2 text-lg font-bold">{user.role}</p>
                </div>

                {/* Buy Trades */}
                <div className="bg-gray-800 p-6 rounded-xl w-[200px] text-center shadow">
                  <p className="text-sm opacity-80">Buy Trades</p>
                  <h2 className="text-3xl font-bold mt-1">0</h2>
                </div>

                {/* Sell Trades */}
                <div className="bg-gray-800 p-6 rounded-xl w-[200px] text-center shadow">
                  <p className="text-sm opacity-80">Sell Trades</p>
                  <h2 className="text-3xl font-bold mt-1">0</h2>
                </div>

              </div>

              
            </div>

            {/* BUTTON ROW */}
            <div className="flex items-center gap-6 mt-6">
              <button className="bg-gray-800 px-6 py-3 rounded-xl text-white shadow">
                Executed Orders
              </button>
              <button className="bg-gray-800 px-6 py-3 rounded-xl text-white shadow">
                Limit Orders
              </button>
              <button className="bg-gray-800 px-6 py-3 rounded-xl text-white shadow">
                Rejected Orders
              </button>
            </div>
            <div className="flex items-center gap-6 mt-6">
                {/* SEARCH */}
              <div className="relative w-[260px]">
                <FaSearch className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search orders..."
                  className="bg-gray-800 text-white pl-10 pr-4 py-2 rounded-xl w-full 
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* ============================
              📄 ORDERS TABLE
          ============================ */}
          <div className="bg-gray-800 rounded-lg overflow-hidden mt-8">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-700">
                <thead className="bg-gray-750">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider cursor-pointer"
                      onClick={() => handleSort('id')}>
                      Order ID {getSortIcon('id')}
                    </th>

                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider cursor-pointer"
                      onClick={() => handleSort('type')}>
                      Type {getSortIcon('type')}
                    </th>

                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider cursor-pointer"
                      onClick={() => handleSort('symbol')}>
                      Symbol {getSortIcon('symbol')}
                    </th>

                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider cursor-pointer"
                      onClick={() => handleSort('qty')}>
                      Qty {getSortIcon('qty')}
                    </th>

                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider cursor-pointer"
                      onClick={() => handleSort('price')}>
                      Price {getSortIcon('price')}
                    </th>

                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider cursor-pointer"
                      onClick={() => handleSort('status')}>
                      Status {getSortIcon('status')}
                    </th>

                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider cursor-pointer"
                      onClick={() => handleSort('time')}>
                      Time {getSortIcon('time')}
                    </th>
                  </tr>
                </thead>

                <tbody className="bg-gray-800 divide-y divide-gray-700">
                  {currentOrders.length > 0 ? (
                    currentOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-gray-750">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{order.id}</td>

                        <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${
                          order.type === 'BUY' ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {order.type}
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{order.symbol}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{order.qty}</td>

                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                          ₹{order.price.toLocaleString('en-IN')}
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            order.status === 'COMPLETE'
                              ? 'bg-green-100 text-green-800'
                              : order.status === 'PENDING'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {order.status}
                          </span>
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{order.time}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="px-6 py-4 text-center text-sm text-gray-400">
                        No orders found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        {/* <div className="w-full md:w-80 flex-shrink-0">
          <UserDetails />
        </div> */}
      </div>
    </div>
  );
};

export default Order;

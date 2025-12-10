import React, { useState, useEffect } from "react";
import api from "../../lib/api";
import { toast } from "react-toastify";

const OrdersTable = ({ orders }) => {
  if (orders.length === 0) {
    return (
      <div className="w-full flex flex-col justify-center items-center mt-20">
        <img
          src="https://cdn-icons-png.flaticon.com/512/7486/7486765.png"
          alt="empty"
          className="w-40 opacity-80"
        />
        <p className="text-xl font-semibold mt-4">No Orders Found</p>
        <p className="text-gray-400 mt-1">
          This tab is currently empty.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto mt-6">
      <table className="min-w-full text-sm text-left text-gray-400">
        <thead className="text-xs text-gray-300 uppercase bg-gray-700">
          <tr>
            <th scope="col" className="px-6 py-3">Symbol</th>
            <th scope="col" className="px-6 py-3">Type</th>
            <th scope="col" className="px-6 py-3">Quantity</th>
            <th scope="col" className="px-6 py-3">Price</th>
            <th scope="col" className="px-6 py-3">Status</th>
            <th scope="col" className="px-6 py-3">Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="bg-gray-800 border-b border-gray-700">
              <td className="px-6 py-4 font-medium text-white">{order.instrument?.symbol || 'N/A'}</td>
              <td className={`px-6 py-4 ${order.type === 'BUY' ? 'text-green-500' : 'text-red-500'}`}>{order.type}</td>
              <td className="px-6 py-4">{order.quantity}</td>
              <td className="px-6 py-4">${order.price}</td>
              <td className="px-6 py-4">{order.status}</td>
              <td className="px-6 py-4">{new Date(order.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default function Orders() {
  const [activeTab, setActiveTab] = useState("OPEN");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const { data } = await api.get('/users/profile');
        setOrders(data.orders || []);
      } catch (error) {
        toast.error("Failed to fetch orders.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const filteredOrders = orders.filter(order => order.status === activeTab);

  return (
    <div className="w-full min-h-screen bg-gray-800 text-white p-7">
      <h1 className="text-4xl font-bold mb-10">Orders</h1>

      <div className="flex justify-between items-center">
        <div className="flex gap-12">
          {["OPEN", "EXECUTED", "REJECTED", "CANCELLED"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-xl pb-2 ${
                activeTab === tab
                  ? "text-blue-400 border-b-2 border-blue-400"
                  : "text-gray-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <p className="mt-20 text-center">Loading orders...</p>
      ) : (
        <OrdersTable orders={filteredOrders} />
      )}
    </div>
  );
}

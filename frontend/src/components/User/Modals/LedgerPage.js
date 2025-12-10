import React from "react";
import { FiArrowLeft } from "react-icons/fi";
import { Link } from "react-router-dom";

const LedgerPage = () => {
  const demoData = [
    {
      date: "2025-12-08",
      time: "10:30 AM",
      type: "Deposit",
      amount: 50000,
      balance: 134468,
    },
    {
      date: "2025-12-07",
      time: "02:15 PM",
      type: "Trade",
      description: "NIFTY 21000 CE",
      amount: -2500,
      balance: 84468,
    },
    {
      date: "2025-12-06",
      time: "11:00 AM",
      type: "Withdrawal",
      amount: -10000,
      balance: 86968,
    },
    {
      date: "2025-12-05",
      time: "09:45 AM",
      type: "Trade",
      description: "BANKNIFTY 45000 PE",
      amount: 5000,
      balance: 96968,
    },
    {
      date: "2025-12-04",
      time: "03:30 PM",
      type: "Deposit",
      amount: 100000,
      balance: 91968,
    },
    {
      date: "2025-12-04",
      time: "12:46 PM",
      type: "Initial Balance",
      amount: 0,
      balance: 0,
    },
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  return (
    <div className="w-full min-h-screen bg-gray-900 text-white p-4 md:p-6">
      <div className="flex items-center mb-6">
        <Link to="/user/account" className="text-gray-400 hover:text-white">
          <FiArrowLeft size={24} />
        </Link>
        <h1 className="text-2xl md:text-3xl font-bold ml-4">Ledger Log</h1>
      </div>

      <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-400">
            <thead className="text-xs text-gray-300 uppercase bg-gray-700">
              <tr>
                <th scope="col" className="px-6 py-3">
                  Date
                </th>
                <th scope="col" className="px-6 py-3">
                  Time
                </th>
                <th scope="col" className="px-6 py-3">
                  Type
                </th>
                <th scope="col" className="px-6 py-3">
                  Description
                </th>
                <th scope="col" className="px-6 py-3 text-right">
                  Amount
                </th>
                <th scope="col" className="px-6 py-3 text-right">
                  Balance
                </th>
              </tr>
            </thead>
            <tbody>
              {demoData.map((item, index) => (
                <tr key={index} className="bg-gray-800 border-b border-gray-700 hover:bg-gray-600">
                  <td className="px-6 py-4 whitespace-nowrap">{item.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{item.time}</td>
                  <td className="px-6 py-4">{item.type}</td>
                  <td className="px-6 py-4">{item.description || "-"}</td>
                  <td className={`px-6 py-4 text-right whitespace-nowrap font-medium ${
                      item.amount >= 0 ? "text-green-400" : "text-red-400"
                    }`}>
                    {formatCurrency(item.amount)}
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    {formatCurrency(item.balance)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LedgerPage;

import React, { useState, useEffect } from "react";
import { Link } from 'react-router-dom';
import { 
  FiUser, 
  FiDollarSign, 
  FiClock,
  FiSettings,
  FiX
} from "react-icons/fi";
import { useAuth } from "../../contexts/AuthContext";
import api from "../../lib/api";

function Account() {
  const { user } = useAuth(); // Get the logged-in user
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Form states for modals
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [form, setForm] = useState({ type: "Withdraw", amount: "" });
  const [depositForm, setDepositForm] = useState({ type: "Deposit", amount: "" });

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/users/profile');
      setProfileData(data);
    } catch (error) {
      console.error("Failed to fetch user profile", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchProfile(); // Initial fetch
      const intervalId = setInterval(fetchProfile, 10000); // Fetch every 10 seconds

      return () => clearInterval(intervalId); // Cleanup on unmount
    }
  }, [user]);

  const update = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const updateDepositForm = (field, value) => {
    setDepositForm({ ...depositForm, [field]: value });
  };

  const handleWithdrawSubmit = async () => {
    try {
      await api.post('/users/wallet/withdraw', { amount: form.amount });
      alert('Withdrawal request submitted successfully!');
      setShowWithdrawModal(false);
      setForm({ type: "Withdraw", amount: "" });
      fetchProfile(); // Refresh data
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to submit withdrawal request.');
    }
  };

  const handleDepositSubmit = async () => {
    try {
      await api.post('/users/wallet/deposit', { amount: depositForm.amount });
      alert('Deposit request submitted successfully!');
      setShowDepositModal(false);
      setDepositForm({ type: "Deposit", amount: "" });
      fetchProfile(); // Refresh data
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to submit deposit request.');
    }
  };
  
  // Format currency for display
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount || 0);
  };
  
  if (loading) {
    return <div className="p-6 bg-gray-900 min-h-screen text-white text-center">Loading account details...</div>;
  }
  
    if (!profileData || !user) {
    return <div className="p-6 bg-gray-900 min-h-screen text-white text-center">Could not load profile.</div>;
  }

  const { wallet, transactions } = profileData;

  const WithdrawModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-[#0B1C26] rounded-xl w-full max-w-md shadow-xl border border-gray-700">
        <div className="p-5 border-b border-gray-700 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-white">Request Withdrawal</h2>
          <button onClick={() => setShowWithdrawModal(false)} className="text-gray-400 hover:text-white"><FiX size={26} /></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm text-gray-300 mb-1">Withdraw Amount (INR)</label>
            <input
              type="number"
              className="w-full bg-[#1A2B36] text-white px-4 py-3 rounded-lg outline-none border border-gray-700"
              placeholder="Enter amount"
              value={form.amount}
              onChange={(e) => update("amount", e.target.value)}
            />
          </div>
          <button
            onClick={handleWithdrawSubmit}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg text-lg font-medium transition-colors"
          >
            Submit Request
          </button>
        </div>
      </div>
    </div>
  );

  const DepositModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-[#0B1C26] rounded-xl w-full max-w-md shadow-xl border border-gray-700">
        <div className="p-5 border-b border-gray-700 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-white">Request Deposit</h2>
          <button onClick={() => setShowDepositModal(false)} className="text-gray-400 hover:text-white"><FiX size={26} /></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm text-gray-300 mb-1">Deposit Amount (INR)</label>
            <input
              type="number"
              className="w-full bg-[#1A2B36] text-white px-4 py-3 rounded-lg outline-none border border-gray-700"
              placeholder="Enter amount"
              value={depositForm.amount}
              onChange={(e) => updateDepositForm("amount", e.target.value)}
            />
          </div>
          <button
            onClick={handleDepositSubmit}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg text-lg font-medium transition-colors"
          >
            Submit Request
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full min-h-screen bg-gray-900 text-white p-4 md:p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold">My Account</h1>
        <p className="text-gray-400">Manage your account and view transactions.</p>
      </div>

      {/* Account Summary */}
      <div className="bg-gray-800 rounded-xl p-6 mb-6 shadow-lg">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div className="flex items-center mb-4 md:mb-0">
            <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-2xl">
              <FiUser size={28} />
            </div>
            <div className="ml-4">
              <h2 className="text-xl font-semibold">{user.name}</h2>
              <p className="text-gray-400">{user.email}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <div className="bg-gray-700 p-4 rounded-lg">
            <p className="text-gray-400 text-sm">Account Balance</p>
            <p className="text-2xl font-bold">{formatCurrency(wallet?.balance)}</p>
          </div>
          <div className="bg-gray-700 p-4 rounded-lg">
            <p className="text-gray-400 text-sm">Member Since</p>
            <p className="text-2xl font-bold">{new Date(profileData.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <button 
          onClick={() => setShowDepositModal(true)}
          className="bg-green-600 hover:bg-green-700 p-4 rounded-lg flex flex-col items-center justify-center transition-colors"
        >
          <FiDollarSign size={24} className="mb-2" />
          <span>Deposit</span>
        </button>
        <button 
          onClick={() => setShowWithdrawModal(true)}
          className="bg-red-600 hover:bg-red-700 p-4 rounded-lg flex flex-col items-center justify-center transition-colors"
        >
          <FiDollarSign size={24} className="mb-2" />
          <span>Withdraw</span>
        </button>
      </div>
      
      {/* Transaction History */}
      <div className="bg-gray-800 rounded-xl p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Transaction History</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="p-3">Date</th>
                <th className="p-3">Type</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions && transactions.length > 0 ? (
                transactions.map(tx => (
                  <tr key={tx.id} className="border-b border-gray-700">
                    <td className="p-3">{new Date(tx.createdAt).toLocaleString()}</td>
                    <td className="p-3 capitalize">{tx.type}</td>
                    <td className="p-3">{formatCurrency(tx.amount)}</td>
                    <td className={`p-3 capitalize font-medium ${
                      tx.status === 'approved' ? 'text-green-400' :
                      tx.status === 'rejected' ? 'text-red-400' :
                      'text-yellow-400'
                    }`}>
                      {tx.status}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="p-3 text-center text-gray-400">No transactions yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showWithdrawModal && <WithdrawModal />}
      {showDepositModal && <DepositModal />}
      
    </div>
  );
}

export default Account;

// Account.jsx
import React, { useState, useEffect, useCallback } from "react";
import { FiUser, FiDollarSign, FiX } from "react-icons/fi";
import toast, { Toaster } from "react-hot-toast";
import { useAuth } from "../../contexts/AuthContext";
import api from "../../lib/api";

/* -------------------------
   Withdraw Modal (top-level)
   ------------------------- */
const WithdrawModal = React.memo(function WithdrawModal({
  isOpen,
  onClose,
  form,
  onFieldChange,
  onSubmit,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-[#0B1C26] rounded-xl w-full max-w-md shadow-xl border border-gray-700 max-h-[85vh] overflow-y-auto">
        <div className="p-5 border-b border-gray-700 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-white">Request Withdrawal</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <FiX size={26} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm text-gray-300 mb-1">Withdraw Amount (INR)</label>
            <input
              inputMode="numeric"
              pattern="\d*"
              type="text"
              className="w-full bg-[#1A2B36] text-white px-4 py-3 rounded-lg outline-none border border-gray-700"
              placeholder="Enter amount"
              value={form.amount}
              onChange={(e) => onFieldChange("amount", e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Remark</label>
            <input
              type="text"
              className="w-full bg-[#1A2B36] text-white px-4 py-3 rounded-lg outline-none border border-gray-700"
              placeholder="Enter remark"
              value={form.remark}
              onChange={(e) => onFieldChange("remark", e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Account Name</label>
            <input
              type="text"
              className="w-full bg-[#1A2B36] text-white px-4 py-3 rounded-lg outline-none border border-gray-700"
              placeholder="Enter account name"
              value={form.accountName}
              onChange={(e) => onFieldChange("accountName", e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Account Information</label>
            <input
              type="text"
              className="w-full bg-[#1A2B36] text-white px-4 py-3 rounded-lg outline-none border border-gray-700"
              placeholder="Enter account information"
              value={form.accountInformation}
              onChange={(e) => onFieldChange("accountInformation", e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">IFSC Code</label>
            <input
              type="text"
              className="w-full bg-[#1A2B36] text-white px-4 py-3 rounded-lg outline-none border border-gray-700"
              placeholder="Enter IFSC code"
              value={form.ifscCode}
              onChange={(e) => onFieldChange("ifscCode", e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">UPI ID</label>
            <input
              type="text"
              className="w-full bg-[#1A2B36] text-white px-4 py-3 rounded-lg outline-none border border-gray-700"
              placeholder="Enter UPI ID"
              value={form.upiId}
              onChange={(e) => onFieldChange("upiId", e.target.value)}
            />
          </div>

          <button
            onClick={onSubmit}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg text-lg font-medium transition-colors"
          >
            Submit Request
          </button>
        </div>
      </div>
    </div>
  );
});

/* -------------------------
   Deposit Modal (top-level)
   ------------------------- */
const DepositModal = React.memo(function DepositModal({
  isOpen,
  onClose,
  form,
  onFieldChange,
  onFileChange,
  onSubmit,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-[#0B1C26] rounded-xl w-full max-w-md shadow-xl border border-gray-700 max-h-[85vh] overflow-y-auto">
        <div className="p-5 border-b border-gray-700 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-white">Request Deposit</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <FiX size={26} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* Amount */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">Deposit Amount (INR)</label>
            <input
              inputMode="numeric"
              pattern="\d*"
              type="number"
              className="w-full bg-[#1A2B36] text-white px-4 py-3 rounded-lg outline-none border border-gray-700"
              placeholder="Enter amount"
              value={form.amount}
              onChange={(e) => onFieldChange("amount", e.target.value)}
            />
          </div>

          {/* Transaction ID */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">Transaction ID</label>
            <input
              type="text"
              className="w-full bg-[#1A2B36] text-white px-4 py-3 rounded-lg outline-none border border-gray-700"
              placeholder="Enter transaction ID"
              value={form.transactionId}
              onChange={(e) => onFieldChange("transactionId", e.target.value)}
            />
          </div>

          {/* Deposit Image */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">Deposit Image</label>
            <input
              type="file"
              className="w-full bg-[#1A2B36] text-white px-4 py-3 rounded-lg outline-none border border-gray-700"
              onChange={(e) => onFileChange(e.target.files?.[0] ?? null)}
            />
          </div>

          {/* Other fields */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">Remark</label>
            <input
              type="text"
              className="w-full bg-[#1A2B36] text-white px-4 py-3 rounded-lg outline-none border border-gray-700"
              placeholder="Enter remark"
              value={form.remark}
              onChange={(e) => onFieldChange("remark", e.target.value)}
            />
          </div>

          <button
            onClick={onSubmit}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg text-lg font-medium transition-colors"
          >
            Submit Request
          </button>
        </div>
      </div>
    </div>
  );
});

/* -------------------------
   Main Account component
   ------------------------- */
export default function Account() {
  const { user } = useAuth();
  const [profileData, setProfileData] = useState(null);
  const [allTransactions, setAllTransactions] = useState([]); // Store all transactions
  const [loading, setLoading] = useState(true);

  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [showDepositModal, setShowDepositModal] = useState(false);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [transactionsPerPage] = useState(5); // Adjust as needed

  // keep amounts as strings so typing isn't interrupted
  const [withdrawForm, setWithdrawForm] = useState({
    amount: "",
    remark: "",
    accountName: "",
    accountInformation: "",
    ifscCode: "",
    upiId: "",
  });
  const [depositForm, setDepositForm] = useState({
    amount: "",
    transactionId: "",
    depositImage: null,
    remark: "",
    accountName: "",
    accountInformation: "",
    ifscCode: "",
    upiId: "",
  });

  // fetch profile once on mount (no polling to avoid re-renders)
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        setLoading(true);
        const { data } = await api.get("/users/profile");
        if (!cancelled) {
          setProfileData(data);
          // Sort transactions by createdAt in descending order (most recent first)
          const sortedTransactions = data.transactions
            ? [...data.transactions].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            : [];
          setAllTransactions(sortedTransactions);
        }
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch profile");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    if (user) load();
    return () => { cancelled = true; };
  }, [user]);

  // helpers: only allow digits in amount fields
  const onWithdrawFieldChange = useCallback((field, value) => {
    if (field === "amount") {
      if (/^\d*$/.test(value)) {
        setWithdrawForm((p) => ({ ...p, [field]: value }));
      }
    } else {
      setWithdrawForm((p) => ({ ...p, [field]: value }));
    }
  }, []);

  const onDepositFieldChange = useCallback((field, value) => {
    if (field === "amount") {
      // Only allow digits
      if (/^\d*$/.test(value)) {
        setDepositForm((p) => ({ ...p, [field]: value }));
      }
    } else {
      setDepositForm((p) => ({ ...p, [field]: value }));
    }
  }, []);

  const onDepositFileChange = useCallback((file) => {
    setDepositForm((p) => ({ ...p, depositImage: file }));
  }, []);

  const handleWithdrawSubmit = useCallback(async () => {
    try {
      if (!withdrawForm.amount || Number(withdrawForm.amount) <= 0) {
        toast.error("Enter a valid amount");
        return;
      }
      await api.post("/users/wallet/withdraw", { amount: withdrawForm.amount });
      toast.success("Withdrawal request submitted!");
      setShowWithdrawModal(false);
      setWithdrawForm((p) => ({ ...p, amount: "" }));
      // optionally refetch profile here if needed
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to submit withdrawal request.");
    }
  }, [withdrawForm]);


  const handleDepositSubmit = useCallback(async () => {
    try {
      const amountValue = parseInt(depositForm.amount, 10); // Parse as integer

      if (isNaN(amountValue) || amountValue <= 0) {
        toast.error("Enter a valid positive integer amount");
        return;
      }

      const fd = new FormData();
      fd.append("amount", amountValue.toString()); // Convert back to string for FormData
      if (depositForm.transactionId) fd.append("transactionId", depositForm.transactionId);
      if (depositForm.remark) fd.append("remark", depositForm.remark);
      if (depositForm.accountName) fd.append("accountName", depositForm.accountName);
      if (depositForm.accountInformation) fd.append("accountInformation", depositForm.accountInformation);
      if (depositForm.ifscCode) fd.append("ifscCode", depositForm.ifscCode);
      if (depositForm.upiId) fd.append("upiId", depositForm.upiId);
      if (depositForm.depositImage) fd.append("depositImage", depositForm.depositImage);

      await api.post("/users/wallet/deposit", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Deposit request submitted!");
      setShowDepositModal(false);
      setDepositForm({
        amount: "",
        transactionId: "",
        depositImage: null,
        remark: "",
        accountName: "",
        accountInformation: "",
        ifscCode: "",
        upiId: "",
      });
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to submit deposit request.");
    }
  }, [depositForm]);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(amount || 0);

  if (loading && !profileData) {
    return <div className="p-6 bg-gray-900 min-h-screen text-white text-center">Loading account details...</div>;
  }

  if (!profileData || !user) {
    return <div className="p-6 bg-gray-900 min-h-screen text-white text-center">Could not load profile.</div>;
  }

  const { wallet } = profileData;

  // Get current transactions for pagination
  const indexOfLastTransaction = currentPage * transactionsPerPage;
  const indexOfFirstTransaction = indexOfLastTransaction - transactionsPerPage;
  const currentTransactions = allTransactions.slice(indexOfFirstTransaction, indexOfLastTransaction);

  const totalPages = Math.ceil(allTransactions.length / transactionsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-900 text-white p-4 md:p-6">
      <Toaster position="top-center" />

      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold">My Account</h1>
        <p className="text-gray-400">Manage your account and view transactions.</p>
      </div>

      <div className="bg-gray-800 rounded-xl p-6 mb-6 shadow-lg">
        <div className="flex items-center mb-4">
          <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-2xl">
            <FiUser size={28} />
          </div>
          <div className="ml-4">
            <h2 className="text-xl font-semibold">{user.name}</h2>
            <p className="text-gray-400">{user.email}</p>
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

      <div className="grid grid-cols-2 gap-4 mb-6">
        <button onClick={() => setShowDepositModal(true)} className="bg-green-600 hover:bg-green-700 p-4 rounded-lg flex flex-col items-center justify-center transition-colors">
          <FiDollarSign size={24} className="mb-2" />
          <span>Deposit</span>
        </button>

        <button onClick={() => setShowWithdrawModal(true)} className="bg-red-600 hover:bg-red-700 p-4 rounded-lg flex flex-col items-center justify-center transition-colors">
          <FiDollarSign size={24} className="mb-2" />
          <span>Withdraw</span>
        </button>
      </div>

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
              {currentTransactions && currentTransactions.length > 0 ? (
                currentTransactions.map(tx => (
                  <tr key={tx.id} className="border-b border-gray-700">
                    <td className="p-3">{new Date(tx.createdAt).toLocaleString()}</td>
                    <td className="p-3 capitalize">{tx.type}</td>
                    <td className="p-3">{formatCurrency(tx.amount)}</td>
                    <td className={`p-3 capitalize font-medium ${
                      tx.status === 'approved' ? 'text-green-400' :
                      tx.status === 'rejected' ? 'text-red-400' :
                      'text-yellow-400'
                    }`}>{tx.status}</td>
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
        {totalPages > 1 && (
          <div className="flex justify-center items-center space-x-2 mt-6">
            <button
              onClick={prevPage}
              disabled={currentPage === 1}
              className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <span className="text-gray-300">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={nextPage}
              disabled={currentPage === totalPages}
              className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
                )}
              </div>
        
              <div className="bg-gray-800 rounded-xl p-6 mb-6">
                <h3 className="text-lg font-semibold mb-4">Account Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                                <span className="text-gray-400">User ID:</span>
                                <span>{profileData.id}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-400">Email:</span>
                                <span>{user.email}</span>
                              </div>
                              <div className="flex justify-between">
                                            <span className="text-gray-400">Phone:</span>
                                            <span>{profileData.phone}</span>                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Member Since:</span>
                    <span>{new Date(profileData.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
        
              {/* Modals: note these are top-level components and memoized */
        }
      <WithdrawModal
        isOpen={showWithdrawModal}
        onClose={() => setShowWithdrawModal(false)}
        form={withdrawForm}
        onFieldChange={onWithdrawFieldChange}
        onSubmit={handleWithdrawSubmit}
      />

      <DepositModal
        isOpen={showDepositModal}
        onClose={() => setShowDepositModal(false)}
        form={depositForm}
        onFieldChange={onDepositFieldChange}
        onFileChange={onDepositFileChange}
        onSubmit={handleDepositSubmit}
      />
    </div>
  );
}

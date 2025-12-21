import React, { useState, useEffect } from "react";
import api from "../../lib/api";

export default function PayinOut() {
  const [tab, setTab] = useState("pending_deposits");

  const tabButton = (id, label) => (
    <button
      onClick={() => setTab(id)}
      className={`px-6 py-2 rounded-md text-sm font-semibold transition ${
        tab === id
          ? "bg-[#1f2f3f] text-white"
          : "bg-[#2a3b4d] text-gray-300 hover:bg-[#3a4b5d]"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="w-full min-h-screen bg-gray-900 text-white p-6 space-y-6">
      <div className="flex gap-4 flex-wrap">
        {tabButton("pending_deposits", "Pending Deposits")}
        {tabButton("pending_withdrawals", "Pending Withdrawals")}
        {tabButton("all_transactions", "All Transactions")}
      </div>

      <div className="mt-4">
        {tab === "pending_deposits" && <PendingDepositsUI />}
        {tab === "pending_withdrawals" && <PendingWithdrawalsUI />}
        {tab === "all_transactions" && <AllTransactionsUI />}
      </div>
    </div>
  );
}

function PendingDepositsUI() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/admin/transactions/pending");
      setTransactions(Array.isArray(data) ? data.filter(tx => tx.type === 'deposit') : []);
    } catch (error) {
      console.error("Failed to fetch pending deposits", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleApprove = async (transactionId, userName) => {
    try {
      await api.put("/admin/transactions/approve", { transactionId });
      alert(`Transaction approved successfully for ${userName}!`);
      fetchTransactions();
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Failed to approve transaction.";
      alert(`Error: ${errorMessage}`);
    }
  };

  const handleReject = async (transactionId) => {
    try {
      await api.put("/admin/transactions/reject", { transactionId });
      alert("Transaction rejected successfully!");
      fetchTransactions();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to reject transaction.");
    }
  };

  if (loading) return <div className="text-center py-10 text-gray-400">Loading...</div>;

  return <TransactionTable transactions={transactions} onApprove={handleApprove} onReject={handleReject} title="Pending Deposits" showActions={true} />;
}

function PendingWithdrawalsUI() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/admin/transactions/pending");
      setTransactions(Array.isArray(data) ? data.filter(tx => tx.type === 'withdrawal') : []);
    } catch (error) {
      console.error("Failed to fetch pending withdrawals", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleApprove = async (transactionId, userName) => {
    try {
      await api.put("/admin/transactions/approve", { transactionId });
      alert(`Transaction approved successfully for ${userName}!`);
      fetchTransactions();
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Failed to approve transaction.";
      alert(`Error: ${errorMessage}`);
    }
  };

  const handleReject = async (transactionId) => {
    try {
      await api.put("/admin/transactions/reject", { transactionId });
      alert("Transaction rejected successfully!");
      fetchTransactions();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to reject transaction.");
    }
  };

  if (loading) return <div className="text-center py-10 text-gray-400">Loading...</div>;

  return <TransactionTable transactions={transactions} onApprove={handleApprove} onReject={handleReject} title="Pending Withdrawals" showActions={true} />;
}

function AllTransactionsUI() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1 });

  const fetchAllTransactions = async (page = 1) => {
    try {
      setLoading(true);
      const { data } = await api.get(`/admin/transactions?page=${page}`);
      setTransactions(Array.isArray(data.transactions) ? data.transactions : []);
      setPagination({
        currentPage: data.currentPage,
        totalPages: data.totalPages,
      });
    } catch (error) {
      console.error("Failed to fetch all transactions", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllTransactions(1);
  }, []);

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= pagination.totalPages) {
      fetchAllTransactions(newPage);
    }
  };

  if (loading) return <div className="text-center py-10 text-gray-400">Loading...</div>;

  return (
    <div>
      <TransactionTable transactions={transactions} title="All Transactions" showActions={false} />
      <Pagination onPageChange={handlePageChange} currentPage={pagination.currentPage} totalPages={pagination.totalPages} />
    </div>
  );
}

function TransactionTable({ transactions, onApprove, onReject, title, showActions }) {
  const headers = ["User", "Type", "Amount", "Status", "Date", "Transaction ID", "Deposit Image", "Remark", "Account Name", "Account Information", "IFSC Code", "UPI ID"];
  if (showActions) {
      headers.push("Actions");
  }

  return (
    <div className="bg-gray-800 p-4 rounded-lg overflow-x-auto">
      <h2 className="text-xl font-semibold mb-4">{title}</h2>
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-gray-700 text-gray-300">
            {headers.map((h) => <th key={h} className="py-2 px-3">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {transactions.length > 0 ? transactions.map(tx => (
            <tr key={tx.id} className="border-b border-gray-700 hover:bg-gray-700">
              <td className="py-3 px-3">
                <div>{tx.user?.name}</div>
                <div className="text-sm text-gray-400">{tx.user?.email}</div>
              </td>
              <td className="py-3 px-3 capitalize">{tx.type}</td>
              <td className="py-3 px-3">{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(tx.amount || 0)}</td>
              <td className={`py-3 px-3 capitalize ${
                  tx.status === 'approved' ? 'text-green-400' : 
                  tx.status === 'rejected' ? 'text-red-400' : 'text-yellow-400'
              }`}>{tx.status}</td>
              <td className="py-3 px-3">{new Date(tx.createdAt).toLocaleString()}</td>
              <td className="py-3 px-3">{tx.transactionId}</td>
              <td className="py-3 px-3">
                {tx.depositImage && (
                  <a href={`http://localhost:5000/${tx.depositImage}`} target="_blank" rel="noopener noreferrer">
                    <img src={`http://localhost:5000/${tx.depositImage}`} alt="deposit" className="w-16 h-16 object-cover" />
                  </a>
                )}
              </td>
              <td className="py-3 px-3">{tx.remark}</td>
              <td className="py-3 px-3">{tx.accountName}</td>
              <td className="py-3 px-3">{tx.accountInformation}</td>
              <td className="py-3 px-3">{tx.ifscCode}</td>
              <td className="py-3 px-3">{tx.upiId}</td>
              {showActions && (
                <td className="py-3 px-3">
                  <button onClick={() => onApprove(tx.id, tx.user?.name)} className="bg-green-600 hover:bg-green-700 text-white font-bold py-1 px-3 rounded mr-2 text-sm">Approve</button>
                  <button onClick={() => onReject(tx.id)} className="bg-red-600 hover:bg-red-700 text-white font-bold py-1 px-3 rounded text-sm">Reject</button>
                </td>
              )}
            </tr>
          )) : (
            <tr><td colSpan={headers.length} className="text-center py-10 text-gray-400">No transactions found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function Pagination({ currentPage, totalPages, onPageChange }) {
    if (totalPages <= 1) return null;

    return (
      <div className="flex justify-center items-center mt-6 space-x-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-gray-700 rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span className="text-gray-300">
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-gray-700 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    );
  }
  


import React, { useState, useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext";
import api from "../../lib/api";

// Helper function to format currency
const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(amount || 0);

export default function Funds() {
  const { user } = useAuth();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        setLoading(true);
        const { data } = await api.get("/users/profile");
        if (!cancelled) setProfileData(data);
      } catch (err) {
        console.error(err);
        // Optionally show a toast error here
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    if (user) load();
    return () => { cancelled = true; };
  }, [user]);

  if (loading) {
    return <div className="w-full bg-gray-800 text-white p-6 rounded-xl">Loading funds...</div>;
  }

  if (!profileData || !user) {
    return <div className="w-full bg-gray-800 text-white p-6 rounded-xl">Could not load funds.</div>;
  }

  const { wallet } = profileData;

  return (
    <div className="w-full bg-gray-800 text-white p-6 rounded-xl">
      <h2 className="text-2xl font-semibold mb-4">Funds</h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">

        {/* Ledger Balance */}
        <div className="flex flex-col">
          <span className="text-gray-300 text-sm">Ledger Balance</span>
          <span className="text-2xl font-bold">{wallet && wallet.balance !== undefined ? formatCurrency(wallet.balance) : formatCurrency(0)}</span>
        </div>

        {/* Margin Available */}
        <div className="flex flex-col">
          <span className="text-gray-300 text-sm">Margin Available</span>
          <span className="text-2xl font-bold">{wallet && wallet.balance !== undefined ? formatCurrency(wallet.balance) : formatCurrency(0)}</span>
        </div>

        {/* Margin Used */}
        <div className="flex flex-col">
          <span className="text-gray-300 text-sm">Margin Used</span>
          <span className="text-2xl font-bold">₹0</span>
        </div>

        {/* M2M */}
        <div className="flex flex-col">
          <span className="text-gray-300 text-sm">M2M</span>
          <span className="text-2xl font-bold">₹0</span>
        </div>

      </div>
    </div>
  );
}

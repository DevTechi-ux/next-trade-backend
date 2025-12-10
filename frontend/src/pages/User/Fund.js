import React from "react";

export default function Funds() {
  return (
    <div className="w-full bg-gray-800 text-white p-6 rounded-xl">
      <h2 className="text-2xl font-semibold mb-4">Funds</h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">

        {/* Ledger Balance */}
        <div className="flex flex-col">
          <span className="text-gray-300 text-sm">Ledger Balance</span>
          <span className="text-2xl font-bold">₹84468</span>
        </div>

        {/* Margin Available */}
        <div className="flex flex-col">
          <span className="text-gray-300 text-sm">Margin Available</span>
          <span className="text-2xl font-bold">₹84468</span>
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

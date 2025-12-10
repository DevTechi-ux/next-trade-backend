"use client";
import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";


export default function ScriptSettings() {
  return (
    <div className="w-full min-h-screen p-6 bg-[#0d1b2a] text-white">

      {/* Header */}
      {/* Back Button + Title */}
      <div className="flex items-center mb-6">
        <Link to="/user/account" className="text-gray-400 hover:text-white">
          <FiArrowLeft size={24} />
        </Link>
        <h1 className="text-2xl md:text-3xl font-bold ml-4">Script Settings</h1>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by Symbol"
        className="w-full p-3 rounded-lg bg-[#1b263b] text-white border border-gray-700 outline-none mb-4"
      />

      {/* Scrollable Table Wrapper */}
      <div className="w-full overflow-x-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent">
        <table className="min-w-[1600px] w-full border-collapse">
          <thead>
            <tr className="bg-[#1b263b] text-white text-sm">
              {[
                "Symbol",
                "Max/Order Lot",
                "Max/Order Qty",
                "Max/Order Value",
                "Per CR Futures Brokerage",
                "Per Lot Futures Brokerage",
                "Futures Fixed Intraday",
                "Futures Fixed Holding",
                "Option Buying Fixed Intraday",
                "Option Buying Fixed Holding",
                "Option Selling Fixed Intraday",
                "Option Selling Fixed Holding",
                "Option Buying Strike",
                "Option Selling Strike",
                "Limit Point",
                "Futures Block",
                "Option Block",
              ].map((heading, index) => (
                <th
                  key={index}
                  className="p-3 text-left whitespace-nowrap border-b border-gray-700"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          {/* Empty Rows (You can fill dynamic data later) */}
          <tbody>
            <tr>
              {Array(17)
                .fill("")
                .map((_, index) => (
                  <td
                    key={index}
                    className="p-3 border-b border-gray-800 text-gray-400"
                  >
                    {/* Empty cell */}
                  </td>
                ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

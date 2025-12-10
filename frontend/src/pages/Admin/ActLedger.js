import React, { useState } from "react";

export default function ActionLogs() {
  const [search, setSearch] = useState("");

  const tableHeaders = ["Date", "UserID", "By", "Message"];

  // Demo data matching the image
  const logs = [
    {
      date: "08/12/25 Sun, 02:21:40 PM",
      userId: "EG12345",
      by: "EASYGROW",
      message: "Auto Deposit: 10,000.00 (UPI: 1234567890@axl) - TxnID: T1234567890"
    },
    {
      date: "08/12/25 Sun, 02:21:40 PM",
      userId: "EG12345",
      by: "EASYGROW",
      message: "Auto Deposit: 10,000.00 (UPI: 1234567890@axl) - TxnID: T1234567890"
    },
    {
      date: "08/12/25 Sun, 02:21:40 PM",
      userId: "EG12345",
      by: "EASYGROW",
      message: "Auto Deposit: 10,000.00 (UPI: 1234567890@axl) - TxnID: T1234567890"
    }
  ];

  // Filter logs based on search input
  const filteredLogs = logs.filter(log => 
    log.date.toLowerCase().includes(search.toLowerCase()) ||
    log.userId.toLowerCase().includes(search.toLowerCase()) ||
    log.by.toLowerCase().includes(search.toLowerCase()) ||
    log.message.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 text-white bg-gray-900 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Action Logs</h1>

      {/* Filters Row */}
      <div className="flex flex-wrap gap-4 mb-6">
        {/* Start Date */}
        <input
          type="date"
          className="bg-gray-900 px-4 py-3 rounded w-64 border border-gray-700 text-gray-300"
        />

        {/* End Date */}
        <input
          type="date"
          className="bg-gray-900 px-4 py-3 rounded w-64 border border-gray-700 text-gray-300"
        />

        {/* Fetch button */}
        <button className="px-5 py-3 bg-gray-700 rounded border border-gray-600 hover:bg-gray-600">
          Fetch Date
        </button>

        {/* Export Button */}
        <button className="px-5 py-3 bg-gray-700 rounded border border-gray-600 hover:bg-gray-600">
          Export Excel
        </button>

        {/* Dropdown */}
        <select className="bg-gray-900 px-4 py-3 rounded border border-gray-700 text-gray-300 w-80">
          <option>Select an option</option>
          <option>Manual Withdrawal</option>
          <option>Auto Withdrawal</option>
          <option>Manual Deposit</option>
          <option>Auto Deposit</option>
        </select>
      </div>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full px-4 py-3 mb-6 bg-gray-900 border border-gray-700 rounded text-gray-300"
      />

      {/* Table Section */}
      <div className="bg-[#112333] rounded-md overflow-x-auto">
        <table className="w-full min-w-[900px] text-left border-collapse">
          <thead className="bg-gray-800 text-gray-300">
            <tr>
              {tableHeaders.map((head, i) => (
                <th key={i} className="p-3 border-b border-gray-700 whitespace-nowrap">
                  {head}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {filteredLogs.length === 0 ? (
              <tr>
                <td colSpan={tableHeaders.length} className="p-4 text-center text-gray-400">
                  No logs found
                </td>
              </tr>
            ) : (
              filteredLogs.map((row, i) => (
                <tr key={i} className="border-b border-gray-700 hover:bg-gray-800/50">
                  <td className="p-3 whitespace-nowrap">{row.date}</td>
                  <td className="p-3 whitespace-nowrap">{row.userId}</td>
                  <td className="p-3 whitespace-nowrap">{row.by}</td>
                  <td className="p-3">{row.message}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center gap-6 mt-4 text-gray-300">
        <button className="hover:text-white">Previous</button>
        <span>Page 1</span>
        <button className="hover:text-white">Next</button>
      </div>
    </div>
  );
}
import { useState } from "react";

export default function CoinsLogs() {
  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const logs = [
    {
      date: "02/11/25 Sun, 02:21:40 PM",
      credit: 10000,
      debit: 0,
      balance: 10000,
      from: "EG12345",
      to: "EG12345",
      remarks: "Credit from EASYGROW",
    },
  ];

  const filtered = logs.filter(
    (log) =>
      log.date.toLowerCase().includes(search.toLowerCase()) ||
      log.from.toLowerCase().includes(search.toLowerCase()) ||
      log.to.toLowerCase().includes(search.toLowerCase()) ||
      log.remarks.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 text-white bg-gray-900 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Coins Logs</h1>

      {/* Top Controls */}
      <div className="flex flex-wrap gap-4 mb-6">

        {/* From Date */}
        <input
          type="date"
          className="p-3 rounded-lg bg-gray-800 outline-none"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
        />

        {/* To Date */}
        <input
          type="date"
          className="p-3 rounded-lg bg-gray-800 outline-none"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
        />

        {/* Coins */}
        <div className="p-3 bg-gray-800 rounded-lg font-semibold">
          Coins: 10000
        </div>

        {/* Fetch Button */}
        <button className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold">
          Fetch Date
        </button>

        {/* Export Excel */}
        <button className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold">
          Export Excel
        </button>
      </div>

      {/* Search */}
      <input
        className="w-full p-3 rounded-lg bg-gray-800 outline-none mb-5"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-800">
            <tr>
              <th className="p-3">Date</th>
              <th className="p-3">Credit</th>
              <th className="p-3">Debit</th>
              <th className="p-3">Balance</th>
              <th className="p-3">From</th>
              <th className="p-3">To</th>
              <th className="p-3">Remarks</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((log, i) => (
              <tr key={i} className="border-b border-gray-700">
                <td className="p-3">{log.date}</td>
                <td className="p-3">{log.credit}</td>
                <td className="p-3">{log.debit}</td>
                <td className="p-3">{log.balance}</td>
                <td className="p-3">{log.from}</td>
                <td className="p-3">{log.to}</td>
                <td className="p-3">{log.remarks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center gap-10 mt-6 text-sm">
        <span>Page 1</span>

        <button className="hover:underline">Previous</button>
        <button className="hover:underline">Next</button>
      </div>
    </div>
  );
}

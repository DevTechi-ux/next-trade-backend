import React, { useState } from "react";

export default function Users() {
  const [search, setSearch] = useState("");

  const data = [
    {
      position: "P",
      userId: "EGDEMO123",
      name: "EASY GROW DEMO",
      ledgerBal: 85168,
      openPnl: 0,
      m2m: 0,
      ledger: "L",
      marginUsed: 0,
      holdingMargin: 0,
      marginAvailable: 85168,
      weeklyPnl: 0,
      totalPnl: -14832,
      subBroker: "EGDEMO0",
      broker: "EG12345",
      admin: "EASYGROW",
      type: "Exposure",
      sl: "90%",
      mobile: "YES",
      demo: "YES",
      active: "YES",
      created: "26/08/25 Tue, 12:46:30 PM",
    },
  ];

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">

      {/* ----------- Top Stats ----------- */}
      <div className="flex gap-6 mb-6">
        {[
          { title: "Active Users", count: 1 },
          { title: "Demo Users", count: 1 },
          { title: "Net Users", count: 1 },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-gray-800 p-4 rounded-lg w-40 text-center shadow"
          >
            <p className="text-lg">{item.title}</p>
            <p className="text-3xl font-bold mt-1">{item.count}</p>
          </div>
        ))}
      </div>

      {/* ----------- Search Bar ----------- */}
      <input
        type="text"
        className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 mb-4"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* -----------Table ----------- */}
      <div className="overflow-x-auto w-full">
        <table className="min-w-[1800px] text-left border-collapse">
          <thead>
            <tr className="bg-gray-800 text-gray-300">
              {[
                "Position", "UserID", "Name", "Ledger Bal", "Open PNL", "M2M",
                "Ledger", "Margin Used", "Holding Margin", "Margin Available",
                "Weekly Closed PNL", "All Time Closed PNL", "Sub-Broker",
                "Broker", "Admin", "Type", "SL", "Mobile", "Demo", "Active",
                "Created On", "Update",
              ].map((h, i) => (
                <th key={i} className="p-3 whitespace-nowrap border-b border-gray-700">
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.map((row, index) => (
              <tr key={index} className="border-b border-gray-700">
                <td className="p-3">{row.position}</td>
                <td className="p-3">{row.userId}</td>
                <td className="p-3">{row.name}</td>
                <td className="p-3">{row.ledgerBal}</td>
                <td className="p-3">{row.openPnl}</td>
                <td className="p-3">{row.m2m}</td>
                <td className="p-3">
                  <span className="px-3 py-1 bg-gray-700 rounded">{row.ledger}</span>
                </td>
                <td className="p-3">{row.marginUsed}</td>
                <td className="p-3">{row.holdingMargin}</td>
                <td className="p-3">{row.marginAvailable}</td>
                <td className="p-3">{row.weeklyPnl}</td>
                <td className="p-3">{row.totalPnl}</td>
                <td className="p-3">{row.subBroker}</td>
                <td className="p-3">{row.broker}</td>
                <td className="p-3">{row.admin}</td>
                <td className="p-3">{row.type}</td>
                <td className="p-3">{row.sl}</td>
                <td className="p-3">{row.mobile}</td>
                <td className="p-3">{row.demo}</td>
                <td className="p-3">{row.active}</td>
                <td className="p-3 whitespace-nowrap">{row.created}</td>
                <td className="p-3">
                  <button className="px-4 py-2 bg-blue-600 rounded">Update</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ----------- Pagination ----------- */}
      <div className="flex justify-between mt-4 text-gray-300">
        <p>Page 1 of 1</p>
        <div className="flex gap-6">
          <button className="hover:text-white">Previous</button>
          <button className="hover:text-white">Next</button>
        </div>
      </div>
    </div>
  );
}
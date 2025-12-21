import React, { useState, useEffect } from "react";
import api from "../../lib/api";

export default function ActionLogs() {
  const [search, setSearch] = useState("");
  const [actionLogs, setActionLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [logsPerPage] = useState(10); // Number of logs per page

  const tableHeaders = ["Date", "UserID", "By", "Remarks"];

  useEffect(() => {
    const fetchActionLogs = async () => {
      setLoading(true);
      try {
        const { data } = await api.get("/admin/actionlogs"); // Assuming this endpoint exists
        setActionLogs(data); // Assuming data is an array of logs
      } catch (error) {
        console.error("Error fetching action logs:", error);
        setActionLogs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchActionLogs();
  }, []); // Empty dependency array means this runs once on mount

  // Filter logs based on search input
  const filteredLogs = actionLogs.filter(log => 
    log.date.toLowerCase().includes(search.toLowerCase()) ||
    log.userId.toLowerCase().includes(search.toLowerCase()) ||
    log.by.toLowerCase().includes(search.toLowerCase()) ||
    log.remarks.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="p-6 bg-gray-900 min-h-screen text-white flex items-center justify-center">
        Loading action logs...
      </div>
    );
  }

  if (filteredLogs.length === 0 && !loading) {
    return (
      <div className="p-6 bg-gray-900 min-h-screen text-white flex items-center justify-center">
        No action logs found.
      </div>
    );
  }

  // Pagination states
  // const [currentPage, setCurrentPage] = useState(1);
  // const [logsPerPage] = useState(10); // Number of logs per page

  // Get current logs for pagination
  const indexOfLastLog = currentPage * logsPerPage;
  const indexOfFirstLog = indexOfLastLog - logsPerPage;
  const currentLogs = filteredLogs.slice(indexOfFirstLog, indexOfLastLog);

  const totalPages = Math.ceil(filteredLogs.length / logsPerPage);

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
        {/* <select className="bg-gray-900 px-4 py-3 rounded border border-gray-700 text-gray-300 w-80">
          <option>Select an option</option>
          <option>Manual Withdrawal</option>
          <option>Auto Withdrawal</option>
          <option>Manual Deposit</option>
          <option>Auto Deposit</option>
        </select> */}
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
            {currentLogs.length === 0 ? (
              <tr>
                <td colSpan={tableHeaders.length} className="p-4 text-center text-gray-400">
                  No logs found
                </td>
              </tr>
            ) : (
              currentLogs.map((row, i) => (
                <tr key={i} className="border-b border-gray-700 hover:bg-gray-800/50">
                  <td className="p-3 whitespace-nowrap">{row.date}</td>
                  <td className="p-3 whitespace-nowrap">{row.userId}</td>
                  <td className="p-3 whitespace-nowrap">{row.by}</td>
                  <td className="p-3">{row.remarks}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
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
  );
}
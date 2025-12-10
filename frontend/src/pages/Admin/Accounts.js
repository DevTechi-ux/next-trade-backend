export default function WeeklyReportUI() {
  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">

      {/* Toggle Buttons */}
      <div className="flex gap-4 mb-4">
        <button className="px-6 py-3 rounded bg-gray-700 border border-gray-600 hover:bg-gray-600">
          All Users
        </button>

        <button className="px-6 py-3 rounded bg-gray-700 border border-gray-600 hover:bg-gray-600">
          Sub-Brokers
        </button>
      </div>

      <hr className="border-gray-700 mb-6" />

      {/* Filter Row */}
      <div className="flex flex-wrap gap-4">

        {/* From Date */}
        <input
          type="date"
          className="px-4 py-3 w-64 bg-gray-900 border border-gray-700 rounded text-gray-300"
        />

        {/* To Date */}
        <input
          type="date"
          className="px-4 py-3 w-64 bg-gray-900 border border-gray-700 rounded text-gray-300"
        />

        {/* Fetch Date Button */}
        <button className="px-6 py-3 bg-gray-700 border border-gray-600 rounded hover:bg-gray-600">
          Fetch Date
        </button>

        {/* Select Week Dropdown */}
        <select className="px-4 py-3 w-64 bg-gray-900 border border-gray-700 rounded text-gray-300">
          <option>Select Week</option>
          <option>Week 1</option>
          <option>Week 2</option>
          <option>Week 3</option>
          <option>Week 4</option>
        </select>

        {/* Fetch Week Button */}
        <button className="px-6 py-3 bg-gray-700 border border-gray-600 rounded hover:bg-gray-600">
          Fetch Week
        </button>
      </div>
    </div>
  );
}

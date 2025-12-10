"use client";

import { useState } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function ReportsUI() {
  return (
    <div className="w-full min-h-screen p-6 bg-[#0d1b2a] text-white">

      {/* Back Button + Title */}
      <div className="flex items-center mb-6">
        <Link to="/user/account" className="text-gray-400 hover:text-white">
          <FiArrowLeft size={24} />
        </Link>
        <h1 className="text-2xl md:text-3xl font-bold ml-4">Reports</h1>
      </div>


      <div className="bg-[#1b263b] p-6 rounded-lg border border-gray-700">

        {/* Start Date */}
        <div className="mb-6">
          <label className="block mb-2 text-sm font-medium">Start Date</label>
          <div className="relative">
            <input
              type="date"
              className="w-full p-4 bg-[#0d1b2a] text-white rounded-lg border border-gray-700 outline-none"
            />
            <span className="absolute right-4 top-4 text-gray-400">📅</span>
          </div>
        </div>

        {/* End Date */}
        <div className="mb-6">
          <label className="block mb-2 text-sm font-medium">End Date</label>
          <div className="relative">
            <input
              type="date"
              className="w-full p-4 bg-[#0d1b2a] text-white rounded-lg border border-gray-700 outline-none"
            />
            <span className="absolute right-4 top-4 text-gray-400">📅</span>
          </div>
        </div>

        {/* Week Select */}
        <div className="mb-6">
          <label className="block mb-2 text-sm font-medium">Select Week</label>
          <div className="relative">
            <select
              className="w-full p-4 bg-[#0d1b2a] text-white rounded-lg border border-gray-700 outline-none appearance-none"
            >
              <option value="">Select Week</option>
              <option value="week1">Week 1</option>
              <option value="week2">Week 2</option>
              <option value="week3">Week 3</option>
            </select>
          </div>
        </div>

      </div>

      {/* Submit Button */}
      <button className="w-full mt-6 bg-[#1976f2] hover:bg-[#1565c0] transition-all text-white py-4 rounded-lg text-lg font-semibold">
        Submit
      </button>
    </div>
  );
}

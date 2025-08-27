import React from "react";
import { FaCheckCircle, FaClock, FaTimesCircle } from "react-icons/fa";

export default function Stats({ bookings }) {
  const total = bookings.length;
  const upcoming = bookings.filter(b => b.status === "Confirmed").length;
  const cancelled = bookings.filter(b => b.status === "Cancelled").length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  <div className="bg-white rounded-2xl shadow-lg p-6 flex items-center gap-4 hover:scale-105 transition">
    <FaCheckCircle className="text-3xl text-green-500" />
    <div>
      <div className="text-2xl font-bold text-gray-900">{total}</div>
      <div className="text-gray-500">Total Bookings</div>
    </div>
  </div>
  <div className="bg-white rounded-2xl shadow-lg p-6 flex items-center gap-4 hover:scale-105 transition">
    <FaClock className="text-3xl text-blue-500" />
    <div>
      <div className="text-2xl font-bold text-gray-900">{upcoming}</div>
      <div className="text-gray-500">Upcoming</div>
    </div>
  </div>
  <div className="bg-white rounded-2xl shadow-lg p-6 flex items-center gap-4 hover:scale-105 transition">
    <FaTimesCircle className="text-3xl text-red-500" />
    <div>
      <div className="text-2xl font-bold text-gray-900">{cancelled}</div>
      <div className="text-gray-500">Cancelled</div>
    </div>
  </div>
</div>

  );
}

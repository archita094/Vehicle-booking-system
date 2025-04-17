import React from "react";
import { FaCheckCircle, FaClock, FaTimesCircle } from "react-icons/fa";

export default function Stats({ bookings }) {
  const total = bookings.length;
  const upcoming = bookings.filter(b => b.status === "Confirmed").length;
  const cancelled = bookings.filter(b => b.status === "Cancelled").length;

  return (
    <div className="flex gap-16  ml-18">
      <div className="flex-1 bg-white rounded-xl shadow p-6 flex items-center gap-4">
        <FaCheckCircle className="text-2xl text-indigo-500" />
        <div>
          <div className="text-lg w-30 font-semibold text-black">{total}</div>
          <div className="text-gray-500 text-sm">Total Bookings</div>
        </div>
      </div>
      <div className="flex-1 bg-white rounded-xl shadow p-6 flex items-center gap-4">
        <FaClock className="text-2xl text-green-500" />
        <div>
          <div className="text-lg w-30 font-semibold text-black">{upcoming}</div>
          <div className="text-gray-500 text-sm">Upcoming</div>
        </div>
      </div>
      <div className="flex-1 bg-white rounded-xl shadow p-6 flex items-center gap-4">
        <FaTimesCircle className="text-2xl text-red-500" />
        <div>
          <div className="text-lg  w-30 font-semibold text-black">{cancelled}</div>
          <div className="text-gray-500 text-sm">Cancelled</div>
        </div>
      </div>
    </div>
  );
}

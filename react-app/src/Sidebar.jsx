import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaTachometerAlt, FaCar, FaSignOutAlt } from 'react-icons/fa';

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="fixed top-0 left-0 h-full w-64 bg-gradient-to-b from-indigo-600 via-indigo-500 to-violet-600 text-white flex flex-col shadow-2xl z-20">
  <div className="flex items-center gap-3 px-6 py-6 border-b border-indigo-400">
    <FaCar size={32} className="text-white" />
    <span className="text-xl font-bold tracking-wide">Vehicle Booking</span>
  </div>
  <nav className="flex-1 py-6">
    <ul className="space-y-2">
      <li>
        <Link
          to="/"
          className={`flex items-center gap-3 px-6 py-3 rounded-lg transition ${
            location.pathname === '/'
              ? 'bg-white text-indigo-600 font-semibold shadow-md'
              : 'hover:bg-indigo-100 hover:text-indigo-700'
          }`}
        >
          <FaTachometerAlt />
          <span>Dashboard</span>
        </Link>
      </li>
      <li>
        <button
          onClick={() => alert('Logging out...')}
          className="flex items-center gap-3 px-6 py-3 w-full text-left rounded-lg hover:bg-indigo-100 hover:text-indigo-700 transition"
        >
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </li>
    </ul>
  </nav>
</aside>

  );
}

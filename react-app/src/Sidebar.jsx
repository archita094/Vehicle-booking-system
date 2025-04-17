import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaTachometerAlt, FaCar, FaSignOutAlt } from 'react-icons/fa';

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="fixed top-0 left-0 h-full w-70 border-r-3 border-[#433878] bg-[#8B5DFF] text-white flex flex-col shadow-lg z-20">

      <div className="flex items-center gap-3 px-6 py-6 border-b border-violet-400">
        <FaCar size={32} className="text-white opacity-90" />
        <span className="text-xl font-bold tracking-wide">Vehicle Booking</span>
      </div>

      <nav className="flex-1 py-4">
        <ul className="space-y-1">
          <li>
            <Link
              to="/"
              className={`flex items-center gap-3 px-6 py-3 transition rounded-lg ${
                location.pathname === '/'
                  ? 'bg-white text-[#8B5DFF] font-semibold'
                  : 'hover:bg-white hover:text-[#8B5DFF]'
              }`}
            >
              <FaTachometerAlt />
              <span>Dashboard</span>
            </Link>
          </li>

          <li>
            <button
              onClick={() => alert('Logging out...')}
              className="flex items-center gap-3 px-6 py-3 w-full text-left transition rounded-lg hover:bg-white hover:text-[#8B5DFF]"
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

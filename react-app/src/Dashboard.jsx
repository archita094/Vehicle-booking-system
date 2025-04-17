import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import DateRangeFilter from './DateRangeFilter';
import Stats from './Stats';

const initialBookings = [
  { id: 1, customer: 'Alice Smith', vehicle: 'Sedan', pickup: '2025-04-18 10:00', dropoff: '2025-04-19 10:00', status: 'Confirmed' },
  { id: 2, customer: 'Bob Johnson', vehicle: 'SUV', pickup: '2025-04-20 09:00', dropoff: '2025-04-21 09:00', status: 'Pending' },
  { id: 3, customer: 'Charlie Lee', vehicle: 'Hatchback', pickup: '2025-04-22 12:00', dropoff: '2025-04-23 12:00', status: 'Cancelled' },
];

export default function Dashboard() {
  const [bookings, setBookings] = useState(initialBookings);
  const [filteredBookings, setFilteredBookings] = useState(initialBookings);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newBooking, setNewBooking] = useState({
    customer: '',
    vehicle: '',
    pickup: '',
    dropoff: '',
    status: 'Pending',
  });

  const handleAddBooking = (e) => {
    e.preventDefault();
    const { customer, vehicle, pickup, dropoff } = newBooking;
    if (!customer || !vehicle || !pickup || !dropoff) {
      alert("Please fill in all fields.");
      return;
    }
    const id = bookings.length ? Math.max(...bookings.map(b => b.id)) + 1 : 1;
    const booking = { ...newBooking, id };
    const updated = [...bookings, booking];
    setBookings(updated);
    setFilteredBookings(updated);
    setNewBooking({ customer: '', vehicle: '', pickup: '', dropoff: '', status: 'Pending' });
    setShowAddForm(false);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;
    const updated = bookings.filter(b => b.id !== id);
    setBookings(updated);
    setFilteredBookings(updated);
  };

  const handleFilter = (start, end) => {
    const filtered = bookings.filter(({ pickup }) => {
      const date = new Date(pickup);
      return (!start || date >= new Date(start)) && (!end || date <= new Date(end));
    });
    setFilteredBookings(filtered);
  };

  return (
    <div className="bg-white rounded-xl min-h-screen py-6 px-6">
    <h1 className="text-4xl font-extrabold mb-8 text-center text-indigo-800 tracking-wide">
      🚗 Vehicle Booking Dashboard
    </h1>
  
    <div className="bg-white shadow-xl rounded-xl p-6 mb-8 max-w-5xl mx-auto">
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Stats bookings={filteredBookings} />
      </div>
  
      {/* Filter and Add Button */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4 bg-white p-4 rounded-xl shadow">
        <DateRangeFilter onFilter={handleFilter} />
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
        >
          + Add Booking
        </button>
      </div>
  
      {/* Add Booking Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddBooking}
          className="bg-white rounded-xl shadow p-6 mb-8 flex flex-wrap gap-4 items-end"
        >
          {['customer', 'vehicle'].map((key) => (
            <input
              key={key}
              type="text"
              placeholder={key === 'customer' ? 'Customer Name' : 'Vehicle Type'}
              className="border border-gray-300 rounded px-4 py-2 text-black w-full sm:w-auto"
              value={newBooking[key]}
              onChange={(e) => setNewBooking({ ...newBooking, [key]: e.target.value })}
            />
          ))}
          {['pickup', 'dropoff'].map((type) => (
            <input
              key={type}
              type="datetime-local"
              className="border border-gray-300 rounded px-4 py-2 text-black w-full sm:w-auto"
              value={newBooking[type]}
              onChange={(e) => setNewBooking({ ...newBooking, [type]: e.target.value })}
            />
          ))}
          <select
            className="border border-gray-300 rounded px-4 py-2 text-black w-full sm:w-auto"
            value={newBooking.status}
            onChange={(e) => setNewBooking({ ...newBooking, status: e.target.value })}
          >
            {['Pending', 'Confirmed', 'Cancelled'].map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
          <button
            type="submit"
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => setShowAddForm(false)}
            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500 transition"
          >
            Cancel
          </button>
        </form>
      )}
  
      {/* Table Section - No X Scroll */}
      <div className="overflow-x-auto bg-white rounded-xl shadow mb-8">
        <table className="w-full table-auto text-left">
          <thead>
            <tr className="bg-indigo-100 text-indigo-900 text-sm uppercase tracking-wider">
              {['Booking ID', 'Customer', 'Vehicle', 'Pickup', 'Drop-off', 'Status', 'Actions'].map((head) => (
                <th key={head} className="px-4 py-3 font-semibold">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredBookings.map((booking) => (
              <tr key={booking.id} className="hover:bg-indigo-50 transition text-sm">
                <td className="px-4 py-4 font-medium text-indigo-600">
                  <Link to={`/bookings/${booking.id}`} className="hover:underline">{booking.id}</Link>
                </td>
                <td className="px-4 py-4 text-indigo-900">{booking.customer}</td>
                <td className="px-4 py-4 text-indigo-900">{booking.vehicle}</td>
                <td className="px-4 py-4 text-indigo-900">{booking.pickup}</td>
                <td className="px-4 py-4 text-indigo-900">{booking.dropoff}</td>
                <td className="px-4 py-4">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold
                      ${booking.status === 'Confirmed' ? 'bg-green-100 text-green-700'
                        : booking.status === 'Pending' ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'}`}
                  >
                    {booking.status}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <button
                    onClick={() => handleDelete(booking.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 font-semibold transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {filteredBookings.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center py-8 text-gray-400">
                  No bookings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  </div>
  
  );
}

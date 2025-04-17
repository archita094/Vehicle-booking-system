import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const bookingsData = [
  { id: 1, customer: 'Alice Smith', vehicle: 'Sedan', pickup: '2025-04-18 10:00',
    dropoff: '2025-04-19 10:00', status: 'Confirmed', 
    customerInfo: { email: 'alice@example.com', phone: '123-456-7890' },
    vehicleInfo: { make: 'Toyota', model: 'Camry', year: 2022 } },
  // ... other bookings
];

export default function BookingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const booking = bookingsData.find(b => b.id === parseInt(id));

  return (
    <div className="pl-56 min-h-screen bg-gray-50 py-8 px-6">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow p-8">
        <h2 className="text-2xl font-bold mb-6 text-indigo-900">Booking Details #{booking.id}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <h3 className="text-lg font-semibold text-indigo-700 mb-2">Customer Information</h3>
            <p><span className="font-medium">Name:</span> {booking.customer}</p>
            <p><span className="font-medium">Email:</span> {booking.customerInfo.email}</p>
            <p><span className="font-medium">Phone:</span> {booking.customerInfo.phone}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-indigo-700 mb-2">Vehicle Details</h3>
            <p><span className="font-medium">Type:</span> {booking.vehicle}</p>
            <p><span className="font-medium">Make/Model:</span> {booking.vehicleInfo.make} {booking.vehicleInfo.model}</p>
            <p><span className="font-medium">Year:</span> {booking.vehicleInfo.year}</p>
          </div>
        </div>
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-indigo-700 mb-2">Booking Dates</h3>
          <p><span className="font-medium">Pickup:</span> {booking.pickup}</p>
          <p><span className="font-medium">Drop-off:</span> {booking.dropoff}</p>
          <p><span className="font-medium">Status:</span>
            <span className={`ml-2 px-3 py-1 rounded-full text-xs font-semibold ${
              booking.status === 'Confirmed'
                ? 'bg-green-100 text-green-700'
                : booking.status === 'Pending'
                ? 'bg-yellow-100 text-yellow-700'
                : 'bg-red-100 text-red-700'
            }`}>
              {booking.status}
            </span>
          </p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={() => navigate(-1)}
            className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300"
          >
            Back to Dashboard
          </button>
          <button
            onClick={() => alert('Edit booking')}
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
          >
            Edit
          </button>
          <button
  onClick={() => alert('Cancel booking')}
  className="bg-black text-black px-4 py-2 rounded hover:bg-black/80 transition"
>
  Cancel
</button>

        </div>
      </div>
    </div>
  );
}

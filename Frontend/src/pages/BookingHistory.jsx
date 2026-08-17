import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import API from "../services/api";

function BookingHistory() {

  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    try {
      const res = await API.get("/bookings");
      setBookings(res.data);
    } catch (error) {
      toast.error("Failed to load booking history");
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (id) => {
    try {
      await API.delete(`/bookings/${id}`);
      toast.success("Booking Cancelled ❌");
      fetchBookings();
    } catch (error) {
      toast.error("Cancel failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#800020] to-black pt-32 px-6">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-playfair text-[#E6BE8A] mb-12">
          Your Booking History
        </h2>

        {bookings.length === 0 && (
          <p className="text-gray-300">No bookings yet.</p>
        )}

        <div className="space-y-8">
          {bookings.map((booking) => (
            <motion.div
              key={booking.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/10 backdrop-blur-xl border border-[#E6BE8A]/30 
                         rounded-3xl p-8 text-white"
            >
              <h3 className="text-2xl text-[#E6BE8A] font-playfair">
                {booking.brideName} & {booking.groomName}
              </h3>

              <p>Date: {booking.eventDate}</p>
              <p>Guests: {booking.guestCount}</p>
              <p>Venue: {booking.venueType}</p>
              <p>Status: {booking.status}</p>
              <p>Total: ₹{booking.totalPrice?.toLocaleString()}</p>

              <button
                onClick={() => handleCancel(booking.id)}
                className="mt-4 bg-red-600 px-4 py-2 rounded-full hover:scale-105 transition"
              >
                Cancel Booking
              </button>

            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default BookingHistory;
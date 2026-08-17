import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import API from "../services/api";

function Booking() {

  const [form, setForm] = useState({
    brideName: "",
    groomName: "",
    eventDate: "",
    guestCount: "",
    venueType: "",
    totalPrice: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/bookings", {
        ...form,
        guestCount: Number(form.guestCount),
        totalPrice: Number(form.totalPrice)
      });

      toast.success("Booking Created Successfully 🎉");

      setForm({
        brideName: "",
        groomName: "",
        eventDate: "",
        guestCount: "",
        venueType: "",
        totalPrice: ""
      });

    } catch (error) {
      console.error(error);
      toast.error("Booking failed ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#800020] to-black pt-32 px-6">

      <div className="max-w-5xl mx-auto">

        <h2 className="text-4xl font-playfair text-[#E6BE8A] mb-12">
          Book Your Event
        </h2>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/10 backdrop-blur-xl border border-[#E6BE8A]/30 
                     rounded-3xl p-10 text-white space-y-8 shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
        >

          <div className="grid md:grid-cols-2 gap-8">

            <input
              name="brideName"
              value={form.brideName}
              onChange={handleChange}
              placeholder="Bride Name"
              required
              className="bg-white/20 p-4 rounded-xl focus:outline-none 
                         focus:ring-2 focus:ring-[#E6BE8A] placeholder-white/70"
            />

            <input
              name="groomName"
              value={form.groomName}
              onChange={handleChange}
              placeholder="Groom Name"
              required
              className="bg-white/20 p-4 rounded-xl focus:outline-none 
                         focus:ring-2 focus:ring-[#E6BE8A] placeholder-white/70"
            />

            <input
              type="date"
              name="eventDate"
              value={form.eventDate}
              onChange={handleChange}
              required
              className="bg-white/20 p-4 rounded-xl focus:outline-none 
                         focus:ring-2 focus:ring-[#E6BE8A]"
            />

            <input
              type="number"
              name="guestCount"
              value={form.guestCount}
              onChange={handleChange}
              placeholder="Guest Count"
              required
              className="bg-white/20 p-4 rounded-xl focus:outline-none 
                         focus:ring-2 focus:ring-[#E6BE8A] placeholder-white/70"
            />

            <input
              name="venueType"
              value={form.venueType}
              onChange={handleChange}
              placeholder="Venue Type (Resort, Palace, Beach...)"
              required
              className="bg-white/20 p-4 rounded-xl focus:outline-none 
                         focus:ring-2 focus:ring-[#E6BE8A] placeholder-white/70"
            />

            <input
              type="number"
              name="totalPrice"
              value={form.totalPrice}
              onChange={handleChange}
              placeholder="Total Price"
              required
              className="bg-white/20 p-4 rounded-xl focus:outline-none 
                         focus:ring-2 focus:ring-[#E6BE8A] placeholder-white/70"
            />

          </div>

          <div className="text-center pt-4">
            <button
              type="submit"
              className="bg-gradient-to-r from-[#800020] to-[#E6BE8A] 
                         px-10 py-3 rounded-full hover:scale-105 
                         transition duration-300 shadow-lg"
            >
              Confirm Booking
            </button>
          </div>

        </motion.form>

      </div>
    </div>
  );
}

export default Booking;
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaStar,
  FaUsers,
  FaHotel,
  FaArrowRight,
} from "react-icons/fa";

const venues = [
  {
    id: 1,
    name: "Royal Palace Convention",
    city: "Bhubaneswar",
    rating: 4.9,
    guests: "300 - 1500 Guests",
    price: "₹2,50,000",
    type: "Banquet Hall",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "The Grand Resort",
    city: "Puri",
    rating: 4.8,
    guests: "200 - 1200 Guests",
    price: "₹3,80,000",
    type: "Resort",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Lotus Garden",
    city: "Cuttack",
    rating: 4.7,
    guests: "150 - 800 Guests",
    price: "₹1,80,000",
    type: "Outdoor Venue",
    image:
      "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Elite Wedding Hall",
    city: "Berhampur",
    rating: 5.0,
    guests: "250 - 1000 Guests",
    price: "₹2,90,000",
    type: "Luxury Hall",
    image:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=900&q=80",
  },
];

const VenueListing = () => {
  return (
    <div className="min-h-screen bg-[#FFF8F0] pt-28">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-12">

          <h1 className="text-5xl font-black text-[#5E0017]">
            Find Your Dream Wedding Venue
          </h1>

          <p className="mt-4 text-gray-600 text-lg">
            Browse premium banquet halls, resorts and destination wedding venues
            across Odisha.
          </p>

        </div>

        {/* Search */}

        <div className="bg-white rounded-3xl shadow-xl p-6 grid lg:grid-cols-5 gap-4 mb-14">

          <input
            type="text"
            placeholder="Search Venue"
            className="border rounded-xl px-4 py-3 outline-none"
          />

          <select className="border rounded-xl px-4 py-3">
            <option>City</option>
            <option>Bhubaneswar</option>
            <option>Cuttack</option>
            <option>Puri</option>
            <option>Berhampur</option>
          </select>

          <select className="border rounded-xl px-4 py-3">
            <option>Venue Type</option>
            <option>Banquet Hall</option>
            <option>Resort</option>
            <option>Garden</option>
            <option>Luxury Hall</option>
          </select>

          <select className="border rounded-xl px-4 py-3">
            <option>Budget</option>
            <option>₹1L - ₹2L</option>
            <option>₹2L - ₹3L</option>
            <option>₹3L+</option>
          </select>

          <button className="bg-[#5E0017] text-white rounded-xl font-semibold hover:bg-[#7A1632] transition">
            Search
          </button>

        </div>

        {/* Venue Cards */}

        <div className="grid md:grid-cols-2 gap-8">

          {venues.map((venue) => (

            <motion.div
              key={venue.id}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl overflow-hidden shadow-xl"
            >

              <img
                src={venue.image}
                alt={venue.name}
                className="h-72 w-full object-cover"
              />

              <div className="p-7">

                <div className="flex justify-between items-start">

                  <div>

                    <h2 className="text-3xl font-bold text-[#5E0017]">
                      {venue.name}
                    </h2>

                    <div className="flex items-center gap-2 mt-3 text-gray-600">
                      <FaMapMarkerAlt />
                      {venue.city}
                    </div>

                  </div>

                  <div className="flex items-center gap-2 bg-yellow-100 px-3 py-2 rounded-full">

                    <FaStar className="text-yellow-500" />

                    <span className="font-semibold">
                      {venue.rating}
                    </span>

                  </div>

                </div>

                <div className="grid md:grid-cols-2 gap-4 mt-8">

                  <div className="bg-[#FFF8F0] rounded-xl p-5 text-center">

                    <FaHotel className="mx-auto text-[#D4AF37] text-3xl" />

                    <p className="mt-2 font-semibold">
                      {venue.type}
                    </p>

                  </div>

                  <div className="bg-[#FFF8F0] rounded-xl p-5 text-center">

                    <FaUsers className="mx-auto text-[#D4AF37] text-3xl" />

                    <p className="mt-2 font-semibold">
                      {venue.guests}
                    </p>

                  </div>

                </div>

                <div className="flex justify-between items-center mt-8">

                  <div>

                    <p className="text-gray-500">
                      Starting From
                    </p>

                    <h2 className="text-3xl font-black text-[#5E0017]">
                      {venue.price}
                    </h2>

                  </div>

                  <div className="flex gap-3">

                    <button className="border-2 border-[#5E0017] text-[#5E0017] px-5 py-3 rounded-full font-semibold hover:bg-[#5E0017] hover:text-white transition">
                      View Details
                    </button>

                    <button className="bg-[#D4AF37] text-[#5E0017] px-5 py-3 rounded-full font-bold hover:scale-105 transition flex items-center gap-2">
                      Book Now
                      <FaArrowRight />
                    </button>

                  </div>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </div>
  );
};

export default VenueListing;
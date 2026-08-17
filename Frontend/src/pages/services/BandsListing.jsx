import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaStar,
  FaMusic,
  FaVolumeUp,
  FaArrowRight,
} from "react-icons/fa";

const bands = [
  {
    id: 1,
    name: "LK DJ Koraput",
    city: "Koraput",
    rating: 5.0,
    experience: "10+ Years",
    price: "₹15,000",
    type: "DJ & Sound System",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Royal Wedding Band",
    city: "Bhubaneswar",
    rating: 4.9,
    experience: "15+ Years",
    price: "₹25,000",
    type: "Wedding Band",
    image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Elite DJ Events",
    city: "Cuttack",
    rating: 4.8,
    experience: "8+ Years",
    price: "₹18,000",
    type: "DJ & Lighting",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Melody Orchestra",
    city: "Berhampur",
    rating: 4.9,
    experience: "12+ Years",
    price: "₹30,000",
    type: "Live Orchestra",
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=80",
  },
];

const BandsListing = () => {
  return (
    <div className="min-h-screen bg-[#FFF8F0] pt-28">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h1 className="text-5xl font-black text-[#5E0017]">
            Find The Best Wedding Bands & DJs
          </h1>

          <p className="mt-4 text-gray-600 text-lg">
            Compare DJs, wedding bands, live music and entertainment services.
          </p>
        </div>

        {/* Search */}

        <div className="bg-white rounded-3xl shadow-xl p-6 grid lg:grid-cols-5 gap-4 mb-14">

          <input
            type="text"
            placeholder="Search DJ / Band"
            className="border rounded-xl px-4 py-3 outline-none"
          />

          <select className="border rounded-xl px-4 py-3">
            <option>City</option>
            <option>Koraput</option>
            <option>Bhubaneswar</option>
            <option>Cuttack</option>
            <option>Berhampur</option>
          </select>

          <select className="border rounded-xl px-4 py-3">
            <option>Category</option>
            <option>DJ</option>
            <option>Wedding Band</option>
            <option>Live Orchestra</option>
            <option>Sound System</option>
          </select>

          <select className="border rounded-xl px-4 py-3">
            <option>Budget</option>
            <option>₹10k - ₹20k</option>
            <option>₹20k - ₹30k</option>
            <option>₹30k+</option>
          </select>

          <button className="bg-[#5E0017] text-white rounded-xl font-semibold hover:bg-[#7A1632] transition">
            Search
          </button>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 gap-8">

          {bands.map((band) => (

            <motion.div
              key={band.id}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl overflow-hidden shadow-xl"
            >

              <img
                src={band.image}
                alt={band.name}
                className="h-72 w-full object-cover"
              />

              <div className="p-7">

                <div className="flex justify-between items-start">

                  <div>

                    <h2 className="text-3xl font-bold text-[#5E0017]">
                      {band.name}
                    </h2>

                    <div className="flex items-center gap-2 mt-3 text-gray-600">
                      <FaMapMarkerAlt />
                      {band.city}
                    </div>

                  </div>

                  <div className="flex items-center gap-2 bg-yellow-100 px-3 py-2 rounded-full">

                    <FaStar className="text-yellow-500" />

                    <span className="font-semibold">
                      {band.rating}
                    </span>

                  </div>

                </div>

                <div className="grid md:grid-cols-2 gap-4 mt-8">

                  <div className="bg-[#FFF8F0] rounded-xl p-5 text-center">

                    <FaMusic className="mx-auto text-[#D4AF37] text-3xl" />

                    <p className="mt-2 font-semibold">
                      {band.type}
                    </p>

                  </div>

                  <div className="bg-[#FFF8F0] rounded-xl p-5 text-center">

                    <FaVolumeUp className="mx-auto text-[#D4AF37] text-3xl" />

                    <p className="mt-2 font-semibold">
                      {band.experience}
                    </p>

                  </div>

                </div>

                <div className="flex justify-between items-center mt-8">

                  <div>

                    <p className="text-gray-500">
                      Starting From
                    </p>

                    <h2 className="text-3xl font-black text-[#5E0017]">
                      {band.price}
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

export default BandsListing;
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaStar,
  FaFemale,
  FaAward,
  FaArrowRight,
} from "react-icons/fa";

const artists = [
  {
    id: 1,
    name: "Glam Studio",
    city: "Bhubaneswar",
    rating: 4.9,
    experience: "10+ Years",
    price: "₹15,000",
    type: "HD Bridal Makeup",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Bridal Beauty Hub",
    city: "Cuttack",
    rating: 4.8,
    experience: "8+ Years",
    price: "₹12,000",
    type: "Airbrush Makeup",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Elegance Makeovers",
    city: "Berhampur",
    rating: 4.9,
    experience: "12+ Years",
    price: "₹18,000",
    type: "Celebrity Makeup",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Royal Bridal Studio",
    city: "Koraput",
    rating: 5.0,
    experience: "15+ Years",
    price: "₹20,000",
    type: "Luxury Bridal",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80",
  },
];

const MakeupListing = () => {
  return (
    <div className="min-h-screen bg-[#FFF8F0] pt-28">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-12">

          <h1 className="text-5xl font-black text-[#5E0017]">
            Find Your Perfect Makeup Artist
          </h1>

          <p className="mt-4 text-gray-600 text-lg">
            Discover experienced bridal makeup artists across Odisha.
          </p>

        </div>

        {/* Search */}

        <div className="bg-white rounded-3xl shadow-xl p-6 grid lg:grid-cols-5 gap-4 mb-14">

          <input
            type="text"
            placeholder="Search Artist"
            className="border rounded-xl px-4 py-3 outline-none"
          />

          <select className="border rounded-xl px-4 py-3">
            <option>City</option>
            <option>Bhubaneswar</option>
            <option>Cuttack</option>
            <option>Berhampur</option>
            <option>Koraput</option>
          </select>

          <select className="border rounded-xl px-4 py-3">
            <option>Makeup Type</option>
            <option>HD</option>
            <option>Airbrush</option>
            <option>Traditional</option>
            <option>Celebrity</option>
          </select>

          <select className="border rounded-xl px-4 py-3">
            <option>Budget</option>
            <option>₹10k - ₹15k</option>
            <option>₹15k - ₹20k</option>
            <option>₹20k+</option>
          </select>

          <button className="bg-[#5E0017] text-white rounded-xl font-semibold hover:bg-[#7A1632] transition">
            Search
          </button>

        </div>

        {/* Artist Cards */}

        <div className="grid md:grid-cols-2 gap-8">

          {artists.map((artist) => (

            <motion.div
              key={artist.id}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl overflow-hidden shadow-xl"
            >

              <img
                src={artist.image}
                alt={artist.name}
                className="h-72 w-full object-cover"
              />

              <div className="p-7">

                <div className="flex justify-between items-start">

                  <div>

                    <h2 className="text-3xl font-bold text-[#5E0017]">
                      {artist.name}
                    </h2>

                    <div className="flex items-center gap-2 mt-3 text-gray-600">
                      <FaMapMarkerAlt />
                      {artist.city}
                    </div>

                  </div>

                  <div className="flex items-center gap-2 bg-yellow-100 px-3 py-2 rounded-full">
                    <FaStar className="text-yellow-500" />
                    <span className="font-semibold">
                      {artist.rating}
                    </span>
                  </div>

                </div>

                <div className="grid md:grid-cols-2 gap-4 mt-8">

                  <div className="bg-[#FFF8F0] rounded-xl p-5 text-center">

                    <FaFemale className="mx-auto text-[#D4AF37] text-3xl" />

                    <p className="mt-2 font-semibold">
                      {artist.type}
                    </p>

                  </div>

                  <div className="bg-[#FFF8F0] rounded-xl p-5 text-center">

                    <FaAward className="mx-auto text-[#D4AF37] text-3xl" />

                    <p className="mt-2 font-semibold">
                      {artist.experience}
                    </p>

                  </div>

                </div>

                <div className="flex justify-between items-center mt-8">

                  <div>

                    <p className="text-gray-500">
                      Starting From
                    </p>

                    <h2 className="text-3xl font-black text-[#5E0017]">
                      {artist.price}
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

export default MakeupListing;
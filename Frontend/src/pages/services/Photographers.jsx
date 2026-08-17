import { motion } from "framer-motion";
import { FaSearch, FaMapMarkerAlt, FaStar, FaCamera } from "react-icons/fa";

const photographers = [
  {
    id: 1,
    name: "Dream Frames Studio",
    city: "Bhubaneswar",
    rating: 4.9,
    experience: "8 Years",
    price: "₹45,000",
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Royal Wedding Films",
    city: "Cuttack",
    rating: 4.8,
    experience: "6 Years",
    price: "₹55,000",
    image:
      "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Capture Moments",
    city: "Koraput",
    rating: 4.7,
    experience: "5 Years",
    price: "₹38,000",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Elite Wedding Studio",
    city: "Berhampur",
    rating: 5.0,
    experience: "10 Years",
    price: "₹75,000",
    image:
      "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=800&q=80",
  },
];

const Photographers = () => {
  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      {/* HERO */}
      <section
        className="relative h-[85vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/70" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center px-6 max-w-5xl"
        >
          <h1 className="text-6xl font-black text-white">
            Wedding
            <span className="text-[#D4AF37]"> Photographers</span>
          </h1>

          <p className="text-xl text-gray-200 mt-6">
            Capture every smile, every emotion, every unforgettable moment with
            Odisha's finest wedding photographers.
          </p>

          {/* Search */}
          <div className="mt-12 bg-white rounded-full shadow-2xl p-3 flex flex-col md:flex-row gap-3">
            <div className="flex items-center flex-1 px-4">
              <FaMapMarkerAlt className="text-[#6D0028]" />
              <input
                type="text"
                placeholder="Enter City"
                className="w-full px-3 py-3 outline-none"
              />
            </div>

            <button className="bg-[#6D0028] hover:bg-[#55001F] text-white rounded-full px-8 py-3 flex items-center gap-3 justify-center">
              <FaSearch />
              Search
            </button>
          </div>
        </motion.div>
      </section>

      {/* STATS */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-6">
          {[
            ["250+", "Photographers"],
            ["15+", "Cities"],
            ["10K+", "Weddings Covered"],
            ["100%", "Verified Vendors"],
          ].map((item) => (
            <div
              key={item[1]}
              className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 duration-300"
            >
              <h2 className="text-4xl font-black text-[#6D0028]">
                {item[0]}
              </h2>
              <p className="mt-3 text-gray-600">{item[1]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FILTERS */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-2xl shadow-lg p-6 grid md:grid-cols-4 gap-4">
          <select className="border rounded-xl p-3">
            <option>Budget</option>
            <option>₹20k - ₹40k</option>
            <option>₹40k - ₹60k</option>
            <option>₹60k+</option>
          </select>

          <select className="border rounded-xl p-3">
            <option>Photography Style</option>
            <option>Candid</option>
            <option>Traditional</option>
            <option>Cinematic</option>
            <option>Drone</option>
          </select>

          <select className="border rounded-xl p-3">
            <option>Rating</option>
            <option>4★ & Above</option>
            <option>4.5★ & Above</option>
          </select>

          <button className="bg-[#D4AF37] rounded-xl font-bold text-[#6D0028]">
            Apply Filters
          </button>
        </div>
      </section>

      {/* CARDS */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
          {photographers.map((item) => (
            <motion.div
              whileHover={{ y: -10 }}
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden shadow-xl"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-64 w-full object-cover"
              />

              <div className="p-6">
                <h2 className="text-2xl font-bold text-[#6D0028]">
                  {item.name}
                </h2>

                <div className="flex items-center gap-2 mt-3 text-gray-600">
                  <FaMapMarkerAlt />
                  {item.city}
                </div>

                <div className="flex items-center gap-2 mt-2 text-yellow-500">
                  <FaStar />
                  {item.rating}
                </div>

                <div className="flex items-center gap-2 mt-2">
                  <FaCamera className="text-[#6D0028]" />
                  {item.experience}
                </div>

                <div className="mt-4">
                  <span className="text-3xl font-bold text-[#6D0028]">
                    {item.price}
                  </span>

                  <span className="text-gray-500"> onwards</span>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-6">
                  <button className="border-2 border-[#6D0028] rounded-xl py-3 font-semibold text-[#6D0028] hover:bg-[#6D0028] hover:text-white transition">
                    View Profile
                  </button>

                  <button className="bg-[#D4AF37] rounded-xl py-3 font-bold text-[#6D0028] hover:scale-105 transition">
                    Book Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#6D0028] py-20 mt-10">
        <div className="max-w-5xl mx-auto text-center px-6">
          <h2 className="text-5xl font-black text-white">
            Let's Capture Your Love Story
          </h2>

          <p className="text-gray-300 mt-6 text-lg">
            Discover trusted photographers who preserve every beautiful moment
            of your wedding.
          </p>

          <button className="mt-10 bg-[#D4AF37] text-[#6D0028] px-10 py-4 rounded-full font-bold hover:scale-105 transition">
            Explore All Photographers
          </button>
        </div>
      </section>
    </div>
  );
};

export default Photographers;
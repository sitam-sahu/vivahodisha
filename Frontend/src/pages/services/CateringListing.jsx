import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaStar,
  FaUtensils,
  FaUsers,
  FaLeaf,
} from "react-icons/fa";

const caterers = [
  {
    id: 1,
    name: "Royal Feast Caterers",
    city: "Bhubaneswar",
    rating: 4.9,
    guests: "100 - 1000",
    price: "₹750 / Plate",
    type: "Veg & Non-Veg",
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Odia Delight Catering",
    city: "Cuttack",
    rating: 4.8,
    guests: "100 - 700",
    price: "₹550 / Plate",
    type: "Traditional",
    image:
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Celebration Foods",
    city: "Berhampur",
    rating: 4.7,
    guests: "200 - 1500",
    price: "₹850 / Plate",
    type: "Premium Buffet",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Elite Caterers",
    city: "Koraput",
    rating: 5.0,
    guests: "100 - 1200",
    price: "₹900 / Plate",
    type: "Luxury",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  },
];

const CateringListing = () => {
  return (
    <div className="min-h-screen bg-[#FFF8F0] pt-28">

      {/* Heading */}

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">

          <h1 className="text-5xl font-black text-[#5E0017]">
            Find Your Perfect Caterer
          </h1>

          <p className="mt-4 text-gray-600 text-lg">
            Compare catering services, pricing, cuisines and reviews.
          </p>

        </div>

        {/* Search */}

        <div className="bg-white rounded-3xl shadow-xl p-6 grid lg:grid-cols-5 gap-4 mb-14">

          <input
            type="text"
            placeholder="Search Caterer"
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
            <option>Cuisine</option>
            <option>Veg</option>
            <option>Non-Veg</option>
            <option>Multi Cuisine</option>
            <option>Traditional</option>
          </select>

          <select className="border rounded-xl px-4 py-3">
            <option>Budget</option>
            <option>₹300-500</option>
            <option>₹500-700</option>
            <option>₹700+</option>
          </select>

          <button className="bg-[#5E0017] text-white rounded-xl font-semibold hover:bg-[#7A1632] transition">
            Search
          </button>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 gap-8">

          {caterers.map((item) => (

            <motion.div
              key={item.id}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl overflow-hidden shadow-xl"
            >

              <img
                src={item.image}
                alt={item.name}
                className="h-72 w-full object-cover"
              />

              <div className="p-7">

                <div className="flex justify-between items-start">

                  <div>

                    <h2 className="text-3xl font-bold text-[#5E0017]">
                      {item.name}
                    </h2>

                    <div className="flex items-center gap-2 mt-3 text-gray-600">
                      <FaMapMarkerAlt />
                      {item.city}
                    </div>

                  </div>

                  <div className="flex items-center gap-2 bg-yellow-100 px-3 py-2 rounded-full">

                    <FaStar className="text-yellow-500" />

                    <span className="font-semibold">
                      {item.rating}
                    </span>

                  </div>

                </div>

                <div className="grid md:grid-cols-3 gap-4 mt-8">

                  <div className="bg-[#FFF8F0] rounded-xl p-4 text-center">

                    <FaUtensils className="mx-auto text-[#D4AF37] text-3xl" />

                    <p className="mt-2 font-semibold">{item.type}</p>

                  </div>

                  <div className="bg-[#FFF8F0] rounded-xl p-4 text-center">

                    <FaUsers className="mx-auto text-[#D4AF37] text-3xl" />

                    <p className="mt-2 font-semibold">
                      {item.guests}
                    </p>

                  </div>

                  <div className="bg-[#FFF8F0] rounded-xl p-4 text-center">

                    <FaLeaf className="mx-auto text-[#D4AF37] text-3xl" />

                    <p className="mt-2 font-semibold">
                      Hygienic Food
                    </p>

                  </div>

                </div>

                <div className="flex justify-between items-center mt-8">

                  <div>

                    <p className="text-gray-500">
                      Starting From
                    </p>

                    <h2 className="text-3xl font-black text-[#5E0017]">
                      {item.price}
                    </h2>

                  </div>

                  <div className="flex gap-3">

                    <button className="border-2 border-[#5E0017] text-[#5E0017] px-5 py-3 rounded-full font-semibold hover:bg-[#5E0017] hover:text-white transition">
                      View Details
                    </button>

                    <button className="bg-[#D4AF37] text-[#5E0017] px-5 py-3 rounded-full font-bold hover:scale-105 transition">
                      Book Now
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

export default CateringListing;
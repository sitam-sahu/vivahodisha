import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaTimes,
  FaSearchPlus,
  FaImages,
} from "react-icons/fa";

const categories = [
  "All",
  "Venues",
  "Decorations",
  "Photography",
  "Makeup",
  "Catering",
  "Bands & DJ",
];

const galleryImages = [
  {
    id: 1,
    category: "Venues",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    category: "Decorations",
    image:
      "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    category: "Photography",
    image:
      "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    category: "Makeup",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    category: "Catering",
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    category: "Bands & DJ",
    image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 7,
    category: "Venues",
    image:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 8,
    category: "Decorations",
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 9,
    category: "Photography",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 10,
    category: "Makeup",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 11,
    category: "Catering",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 12,
    category: "Bands & DJ",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Gallery() {
  const [selected, setSelected] = useState("All");
  const [preview, setPreview] = useState(null);

  const filtered =
    selected === "All"
      ? galleryImages
      : galleryImages.filter(
          (item) => item.category === selected
        );

  return (
    <div className="min-h-screen bg-[#FFF8F0] pt-24">

      {/* Hero */}

      <section className="bg-gradient-to-r from-[#5E0017] to-[#800020] py-20">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <FaImages className="mx-auto text-6xl text-[#D4AF37]" />

          <h1 className="text-5xl md:text-6xl font-black text-white mt-6">
            Wedding Gallery
          </h1>

          <p className="text-gray-200 text-lg mt-6 max-w-3xl mx-auto">
            Explore unforgettable wedding moments, beautiful venues,
            decorations, photography, makeup, catering and entertainment.
          </p>

        </div>

      </section>

      {/* Filter */}

      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-wrap justify-center gap-4">

        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setSelected(item)}
            className={`px-6 py-3 rounded-full font-semibold transition ${
              selected === item
                ? "bg-[#5E0017] text-white"
                : "bg-white text-[#5E0017] shadow"
            }`}
          >
            {item}
          </button>
        ))}

      </div>

      {/* Gallery */}

      <div className="max-w-7xl mx-auto px-6 pb-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {filtered.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ scale: 1.03 }}
            className="relative overflow-hidden rounded-3xl shadow-xl group cursor-pointer"
            onClick={() => setPreview(item.image)}
          >

            <img
              src={item.image}
              alt={item.category}
              className="h-80 w-full object-cover group-hover:scale-110 transition duration-500"
            />

            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center">

              <FaSearchPlus className="text-4xl text-white" />

              <h3 className="mt-4 text-2xl font-bold text-white">
                {item.category}
              </h3>

            </div>

          </motion.div>
        ))}

      </div>

      {/* Lightbox */}

      {preview && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6"
          onClick={() => setPreview(null)}
        >
          <button
            className="absolute top-8 right-8 text-white text-4xl"
            onClick={() => setPreview(null)}
          >
            <FaTimes />
          </button>

          <img
            src={preview}
            alt=""
            className="max-h-[90vh] rounded-2xl shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
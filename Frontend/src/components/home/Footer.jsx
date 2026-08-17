import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

import Container from "../common/Container";

function Footer() {
  return (
    <footer className="bg-black border-t border-[#E6BE8A]/20">
      <Container>
        <div className="grid lg:grid-cols-4 gap-12 py-20">

          {/* Logo */}
          <div>
            <h2 className="font-playfair text-4xl text-[#E6BE8A]">
              VivahOdisha
            </h2>

            <p className="text-gray-400 mt-6 leading-8">
              Crafting unforgettable weddings inspired by
              Odisha's rich traditions and modern luxury.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#E6BE8A] text-xl mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-gray-300">
              <li className="hover:text-[#E6BE8A] cursor-pointer transition">
                About
              </li>

              <li className="hover:text-[#E6BE8A] cursor-pointer transition">
                Services
              </li>

              <li className="hover:text-[#E6BE8A] cursor-pointer transition">
                Packages
              </li>

              <li className="hover:text-[#E6BE8A] cursor-pointer transition">
                Gallery
              </li>

              <li className="hover:text-[#E6BE8A] cursor-pointer transition">
                Contact
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[#E6BE8A] text-xl mb-6">
              Contact
            </h3>

            <div className="space-y-5 text-gray-300">

              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>+91 9777181872</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>vivahodisha@gmail.com</span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={18} />
                <span>Bhubaneswar, Odisha</span>
              </div>

            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-[#E6BE8A] text-xl mb-6">
              Follow Us
            </h3>

            <div className="flex gap-4">

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#E6BE8A] text-black flex items-center justify-center hover:scale-110 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#E6BE8A] text-black flex items-center justify-center hover:scale-110 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#E6BE8A] text-black flex items-center justify-center hover:scale-110 transition"
              >
                <FaYoutube />
              </a>

            </div>
          </div>

        </div>

        <div className="border-t border-white/10 py-6 text-center text-gray-500">
          © {new Date().getFullYear()} VivahOdisha. All Rights Reserved.
        </div>

      </Container>
    </footer>
  );
}

export default Footer;
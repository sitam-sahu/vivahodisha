import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function Navbar({ auth, setAuth }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);

  const navigate = useNavigate();

  const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("email");

  setAuth({
    token: null,
    email: null,
  });

  navigate("/");
};

  const navLink =
    "text-gray-100 hover:text-[#850020] font-medium transition";

  return (
    <header className="fixed top-0 left-0 w-full bg-gradient-to-r from-[#800020]/80 via-[#5e0017]/80 to-[#800020]/80 backdrop-blur-xl backdrop-saturate-150 border-b border-[#D4AF37]/30 shadow-lg z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <Link
  to="/"
  className="text-3xl font-extrabold tracking-wide bg-[linear-gradient(90deg,#850020_0%,#A80E36_20%,#C45A5A_50%,#D99D73_75%,#F0C98A_100%)] bg-clip-text text-transparent transition-all duration-300 hover:brightness-110"
>
  VivahOdisha
</Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-8">

          <NavLink className={navLink} to="/">
            Home
          </NavLink>

          <NavLink className={navLink} to="/about">
            About
          </NavLink>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServiceOpen(true)}
            onMouseLeave={() => setServiceOpen(false)}
          >
            <button className="flex items-center gap-1 text-gray-100 hover:text-[#850020] font-medium">
              Services
              <ChevronDown size={18} />
            </button>

            <AnimatePresence>
              {serviceOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="absolute mt-4 w-56 bg-gradient-to-b from-[#800020]/95 to-[#5e0017]/95 backdrop-blur-xl rounded-xl shadow-xl overflow-hidden border border-[#D4AF37]/40"
                >
                  <Link
                    to="/venues"
                    className="block px-5 py-3 text-gray-100 hover:bg-[#D4AF37]/15 hover:text-[#D4AF37] transition"
                  >
                    Wedding Venues
                  </Link>

                  <Link
                    to="/photographers"
                    className="block px-5 py-3 text-gray-100 hover:bg-[#D4AF37]/15 hover:text-[#D4AF37] transition"
                  >
                    Photographers
                  </Link>

                  <Link
                    to="/decorations"
                    className="block px-5 py-3 text-gray-100 hover:bg-[#D4AF37]/15 hover:text-[#D4AF37] transition"
                  >
                    Decoration
                  </Link>

                  <Link
                    to="/catering"
                    className="block px-5 py-3 text-gray-100 hover:bg-[#D4AF37]/15 hover:text-[#D4AF37] transition"
                  >
                    Catering
                  </Link>

                  <Link
                    to="/makeup"
                    className="block px-5 py-3 text-gray-100 hover:bg-[#D4AF37]/15 hover:text-[#D4AF37] transition"
                  >
                    Makeup Artists
                  </Link>

                  <Link
                    to="/bands"
                    className="block px-5 py-3 text-gray-100 hover:bg-[#D4AF37]/15 hover:text-[#D4AF37] transition"
                  >
                    Band & DJ
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink className={navLink} to="/gallery">
            Gallery
          </NavLink>

          <NavLink className={navLink} to="/contact">
            Contact
          </NavLink>
        </nav>

        {/* Right Buttons */}
        <div className="hidden lg:flex gap-3">

          {!auth.token ? (
            <>
              <Link
  to="/login"
  className="px-5 py-2 bg-[linear-gradient(90deg,#850020_0%,#A80E36_20%,#C45A5A_50%,#D99D73_75%,#F0C98A_100%)] text-white font-semibold rounded-full shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
>
  Login
</Link>

              <Link
  to="/register"
  className="px-5 py-2 bg-[linear-gradient(90deg,#850020_0%,#A80E36_20%,#C45A5A_50%,#D99D73_75%,#F0C98A_100%)] text-white font-semibold rounded-full shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
>
  Register
</Link>
            </>
          ) : (
            <>
              <Link
                to="/profile"
                className="px-5 py-2 bg-gradient-to-r from-[#D4AF37] via-[#f4e3a1] to-[#D4AF37] text-[#5e0017] font-semibold rounded-full hover:brightness-105 transition shadow-md"
              >
                Dashboard
              </Link>

              <button
                onClick={logout}
                className="px-5 py-2 border border-[#D4AF37]/60 text-[#D4AF37] rounded-full hover:bg-[#D4AF37]/15 transition backdrop-blur-sm"
              >
                Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-[#D4AF37]"
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-gradient-to-b from-[#800020]/95 to-[#5e0017]/95 backdrop-blur-xl border-t border-[#D4AF37]/30"
          >
            <div className="flex flex-col p-5 gap-4">

              <Link to="/" className="text-gray-100 hover:text-[#D4AF37]" onClick={() => setMenuOpen(false)}>
                Home
              </Link>

              <Link to="/about" className="text-gray-100 hover:text-[#D4AF37]" onClick={() => setMenuOpen(false)}>
                About
              </Link>

              <Link to="/venues" className="text-gray-100 hover:text-[#D4AF37]" onClick={() => setMenuOpen(false)}>
                Venues
              </Link>

              <Link to="/photographers" className="text-gray-100 hover:text-[#D4AF37]" onClick={() => setMenuOpen(false)}>
                Photographers
              </Link>

              <Link to="/decorations" className="text-gray-100 hover:text-[#D4AF37]" onClick={() => setMenuOpen(false)}>
                Decoration
              </Link>

              <Link to="/catering" className="text-gray-100 hover:text-[#D4AF37]" onClick={() => setMenuOpen(false)}>
                Catering
              </Link>

              <Link to="/makeup" className="text-gray-100 hover:text-[#D4AF37]" onClick={() => setMenuOpen(false)}>
                Makeup
              </Link>

              <Link to="/bands" className="text-gray-100 hover:text-[#D4AF37]" onClick={() => setMenuOpen(false)}>
                Band & DJ
              </Link>

              <Link to="/gallery" className="text-gray-100 hover:text-[#D4AF37]" onClick={() => setMenuOpen(false)}>
                Gallery
              </Link>

              <Link to="/contact" className="text-gray-100 hover:text-[#D4AF37]" onClick={() => setMenuOpen(false)}>
                Contact
              </Link>

              {!auth.token ? (
                <>
                  <Link
                    to="/login"
                    className="border border-[#D4AF37]/60 text-[#D4AF37] text-center py-2 rounded-full"
                    onClick={() => setMenuOpen(false)}
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    className="bg-gradient-to-r from-[#D4AF37] via-[#f4e3a1] to-[#D4AF37] text-[#5e0017] font-semibold text-center py-2 rounded-full"
                    onClick={() => setMenuOpen(false)}
                  >
                    Register
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/profile"
                    className="bg-gradient-to-r from-[#D4AF37] via-[#f4e3a1] to-[#D4AF37] text-[#5e0017] font-semibold text-center py-2 rounded-full"
                    onClick={() => setMenuOpen(false)}
                  >
                    Dashboard
                  </Link>

                  <button
                    onClick={logout}
                    className="border border-[#D4AF37]/60 text-[#D4AF37] py-2 rounded-full"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;

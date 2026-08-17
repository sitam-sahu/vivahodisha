import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { ToastContainer, Bounce } from "react-toastify";
import { useState, useEffect } from "react";

import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/layout/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import ScrollToTop from "./components/common/ScrollToTop";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Booking from "./pages/Booking";
import BookingHistory from "./pages/BookingHistory";
import Profile from "./pages/Profile";
import WeddingVenues from "./pages/services/WeddingVenues";
import VenueListing from "./pages/services/VenueListing";
import Photographers from "./pages/services/Photographers";
import Decoration from "./pages/services/Decoration";
import Catering from "./pages/services/Catering";
import CateringListing from "./pages/services/CateringListing";
import Makeup from "./pages/services/Makeup";
import MakeupListing from "./pages/services/MakeupListing";
import Bands from "./pages/services/Bands";
import BandsListing from "./pages/services/BandsListing";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";

function AnimatedRoutes({ setAuth }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/venues" element={<WeddingVenues />} />
        <Route path="/venue-listing" element={<VenueListing />} />
        <Route path="/photographers" element={<Photographers />} />
        <Route path="/decorations" element={<Decoration />} />
        <Route path="/catering" element={<Catering />} />
        <Route path="/catering-listing" element={<CateringListing />} />
        <Route path="/makeup" element={<Makeup />} />
        <Route path="/makeup-listing" element={<MakeupListing />} />
        <Route path="/bands" element={<Bands />} />
        <Route path="/bands-listing" element={<BandsListing />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/login" element={<Login setAuth={setAuth} />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/booking"
          element={
            <ProtectedRoute>
              <Booking />
            </ProtectedRoute>
          }
        />

        <Route
          path="/booking-history"
          element={
            <ProtectedRoute>
              <BookingHistory />
            </ProtectedRoute>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const [auth, setAuth] = useState({
    token: null,
    email: null,
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    const email = localStorage.getItem("email");

    if (token && email) {
      setAuth({
        token,
        email,
      });
    }
  }, []);

  return (
    <Router>
      {/* Scroll to top on every route change */}
      <ScrollToTop />

      <Navbar auth={auth} setAuth={setAuth} />

      <main className="w-full overflow-x-hidden">
        <AnimatedRoutes setAuth={setAuth} />
      </main>

      <ToastContainer
        position="top-center"
        autoClose={2000}
        theme="colored"
        transition={Bounce}
      />
    </Router>
  );
}

export default App;
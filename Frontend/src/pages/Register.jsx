import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import { toast, Bounce } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

function Register() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {

      const response = await axiosInstance.post("/auth/register", {
        name: name.trim(),
        email: email.trim(),
        password: password.trim()
      });

      console.log("Registration Response:", response.data);

      toast.success(
        response.data.message || "Account Created Successfully 🎉",
        {
          transition: Bounce
        }
      );

      // Clear form
      setName("");
      setEmail("");
      setPassword("");

      // Go to login page
      navigate("/login");

    } catch (error) {

      console.error("Registration Error:", error);

      if (error.response) {

        // Email already exists
        if (
          error.response.status === 400 ||
          error.response.status === 409
        ) {
          toast.error(
            error.response.data?.message ||
            "Email already registered ❌",
            {
              transition: Bounce
            }
          );
        }

        // Validation error
        else if (error.response.status === 422) {
          toast.error(
            "Please enter valid registration details ❌",
            {
              transition: Bounce
            }
          );
        }

        // Other backend errors
        else {
          toast.error(
            error.response.data?.message ||
            "Registration failed. Please try again ❌",
            {
              transition: Bounce
            }
          );
        }

      } else if (error.request) {

        // Backend isn't reachable
        toast.error(
          "Cannot connect to server. Make sure Spring Boot is running ⚠️",
          {
            transition: Bounce
          }
        );

      } else {

        toast.error(
          "Something went wrong. Please try again ❌",
          {
            transition: Bounce
          }
        );
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#800020] via-[#6a001a] to-black"
    >

      <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-10 w-full max-w-[440px] border border-[#E6BE8A]/30">

        <h2 className="text-3xl font-playfair text-center mb-8 text-[#E6BE8A]">
          Create Your Account
        </h2>

        <form
          onSubmit={handleRegister}
          className="flex flex-col gap-5 text-white"
        >

          {/* NAME */}
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            disabled={loading}
            className="bg-white/20 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E6BE8A] disabled:opacity-50"
          />

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
            className="bg-white/20 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E6BE8A] disabled:opacity-50"
          />

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
            className="bg-white/20 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E6BE8A] disabled:opacity-50"
          />

          {/* REGISTER BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="mt-4 bg-gradient-to-r from-[#800020] to-[#E6BE8A] text-white py-3 rounded-xl hover:scale-105 transition disabled:opacity-50 disabled:hover:scale-100"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>

        </form>

        <p className="text-center mt-6 text-sm text-gray-300">

          Already have an account?{" "}

          <Link
            to="/login"
            className="text-[#E6BE8A] font-semibold hover:underline"
          >
            Sign In
          </Link>

        </p>

      </div>

    </motion.div>
  );
}

export default Register;
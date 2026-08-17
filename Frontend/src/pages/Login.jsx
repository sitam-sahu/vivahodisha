import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import { toast, Bounce } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

function Login({ setAuth }) {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {

      const response = await axiosInstance.post("/auth/login", {
        email: email.trim(),
        password: password.trim()
      });

      const data = response.data;

      console.log("Login Response:", data);

      // Store JWT
      localStorage.setItem("token", data.token);

      // Store email
      localStorage.setItem("email", data.email);

      // Update global authentication state
      setAuth({
        token: data.token,
        email: data.email
      });

      toast.success(
        data.message || "Login Successful 🎉",
        {
          transition: Bounce
        }
      );

      navigate("/");

    } catch (error) {

      console.error("Login Error:", error);

      if (error.response) {

        toast.error(
          error.response.data?.message ||
          "Invalid email or password ❌",
          {
            transition: Bounce
          }
        );

      } else if (error.request) {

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
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#800020] via-[#5a0016] to-black"
    >

      <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-10 w-full max-w-[420px] border border-[#E6BE8A]/30">

        <h2 className="text-3xl font-playfair text-center mb-8 text-[#E6BE8A]">
          Welcome Back
        </h2>

        <form
          onSubmit={handleLogin}
          className="flex flex-col gap-5 text-white"
        >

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

          {/* LOGIN BUTTON */}

          <button
            type="submit"
            disabled={loading}
            className="mt-4 bg-gradient-to-r from-[#800020] to-[#E6BE8A] text-white py-3 rounded-xl hover:scale-105 transition disabled:opacity-50 disabled:hover:scale-100"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>

        </form>

        <p className="text-center mt-6 text-sm text-gray-300">

          Don’t have an account?{" "}

          <Link
            to="/register"
            className="text-[#E6BE8A] font-semibold hover:underline"
          >
            Create Account
          </Link>

        </p>

      </div>

    </motion.div>
  );
}

export default Login;
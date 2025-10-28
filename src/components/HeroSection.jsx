import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const HeroSection = () => {
  const { isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleGetStarted = () => {
    isAuthenticated ? navigate("/dashboard") : navigate("/auth");
  };

  return (
    <section className="bg- from-blue-500 to-indigo-500 text-white py-28 px-6 text-center rounded-b-3xl shadow-lg">
      <h2 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
        Manage Your Tickets Effortlessly
      </h2>
      <p className="text-lg md:text-xl mb-6 max-w-2xl mx-auto drop-shadow-md">
        TicketApp helps you create, track, and manage all your support tickets in one place.
      </p>
      <button
        onClick={handleGetStarted}
        className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-xl shadow hover:bg-gray-100 transition"
      >
        Get Started
      </button>
    </section>
  );
};

export default HeroSection;
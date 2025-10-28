import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";

const LandingPage = () => (
  <div className="flex flex-col min-h-screen bg-blue-500">
    {/* Navbar */}
    <Navbar />

    {/* Hero Section */}
    <HeroSection />

    {/* Features Section */}
    <section className="bg-blue-700 py-16 px-6">
      <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
        Features
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition text-center">
          <h4 className="font-semibold mb-2 text-blue-700 text-xl">Create Tickets</h4>
          <p className="text-gray-600">Easily create new tickets and track their status in real-time.</p>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition text-center">
          <h4 className="font-semibold mb-2 text-blue-700 text-xl">Manage Tickets</h4>
          <p className="text-gray-600">Edit, close, or delete tickets as your tasks progress.</p>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition text-center">
          <h4 className="font-semibold mb-2 text-blue-700 text-xl">Track Progress</h4>
          <p className="text-gray-600">See all your tickets in one dashboard with clear status indicators.</p>
        </div>
      </div>
    </section>

    {/* Footer */}
    <Footer />
  </div>
);

export default LandingPage;
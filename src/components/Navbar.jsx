import { Link } from "react-router-dom";

const Navbar = () => (
  <nav className="bg-linear-to-b from-blue-600 to-indigo-600 text-white shadow-md px-6 py-4 flex justify-between items-center">
    <h1 className="text-2xl font-bold hover:text-blue-200 transition">TicketApp</h1>
    <div className="space-x-4">
      <Link to="/" className="hover:text-blue-200 transition">Home</Link>
      <Link
        to="/auth"
        className="bg-white text-blue-700 px-4 py-2 rounded-xl shadow hover:bg-gray-100 transition"
      >
        Login 
      </Link>
    </div>
  </nav>
);

export default Navbar;
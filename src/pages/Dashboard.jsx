import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

const Dashboard = () => {
  const { user, isAuthenticated, logout } = useContext(AuthContext);
  const [tickets, setTickets] = useState([]);
  const [newTicket, setNewTicket] = useState("");
  const [editingTicketId, setEditingTicketId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");

  if (!isAuthenticated) return <Navigate to="/auth" replace />;

  useEffect(() => {
    const storedTickets = localStorage.getItem("ticketapp_tickets");
    if (storedTickets) setTickets(JSON.parse(storedTickets));
  }, []);

  useEffect(() => {
    localStorage.setItem("ticketapp_tickets", JSON.stringify(tickets));
  }, [tickets]);

  const addTicket = () => {
    if (!newTicket.trim()) return;
    const ticket = { id: Date.now(), title: newTicket, status: "Open" };
    setTickets([ticket, ...tickets]);
    setNewTicket("");
  };

  const closeTicket = (id) => {
    setTickets(tickets.map(t => t.id === id ? { ...t, status: "Closed" } : t));
  };

  const editTicket = (ticket) => {
    setEditingTicketId(ticket.id);
    setEditingTitle(ticket.title);
  };

  const saveEdit = () => {
    setTickets(tickets.map(t => t.id === editingTicketId ? { ...t, title: editingTitle } : t));
    setEditingTicketId(null);
    setEditingTitle("");
  };

  const deleteTicket = (id) => {
    setTickets(tickets.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-50 via-blue-100 to-blue-200 p-6">
      

      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-800 mb-4 md:mb-0">
          Dashboard
        </h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-700 font-medium">Hello, {user.email}</span>
          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded-xl shadow hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </header>

      
      <div className="mb-10 flex flex-col md:flex-row gap-3">
        <input
          type="text"
          placeholder="Enter ticket title"
          value={newTicket}
          onChange={(e) => setNewTicket(e.target.value)}
          className="flex-1 p-3 border border-gray-300 rounded-xl shadow focus:ring-2 focus:ring-blue-400 transition"
        />
        <button
          onClick={addTicket}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow hover:bg-blue-700 transition"
        >
          Create Ticket
        </button>
      </div>

    
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tickets.length === 0 && (
          <li className="text-gray-500 col-span-full text-center">No tickets yet.</li>
        )}
        {tickets.map(ticket => (
          <li
            key={ticket.id}
            className="bg-white rounded-2xl shadow-lg p-5 flex flex-col justify-between transition hover:shadow-2xl"
          >
            <div>
              {editingTicketId === ticket.id ? (
                <input
                  type="text"
                  value={editingTitle}
                  onChange={e => setEditingTitle(e.target.value)}
                  className="border border-gray-300 p-2 rounded w-full mb-2 focus:ring-2 focus:ring-blue-400 transition"
                />
              ) : (
                <h2 className="text-xl font-semibold text-blue-800 mb-2">{ticket.title}</h2>
              )}

              
              <div className="w-full h-2 rounded-full bg-gray-200 mb-2 overflow-hidden">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    ticket.status === "Open"
                      ? "bg-green-500 w-2/3"
                      : "bg-red-500 w-full"
                  }`}
                ></div>
              </div>
              <p className={`font-medium ${ticket.status === "Open" ? "text-green-700" : "text-red-600"}`}>
                {ticket.status === "Open" ? "In Progress" : "Closed"}
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-2 mt-4">
              {editingTicketId === ticket.id ? (
                <button
                  onClick={saveEdit}
                  className="bg-blue-500 text-white px-3 py-1 rounded-xl shadow hover:bg-blue-600 transition"
                >
                  Save
                </button>
              ) : (
                <>
                  {ticket.status === "Open" && (
                    <button
                      onClick={() => closeTicket(ticket.id)}
                      className="bg-blue-400 text-white px-3 py-1 rounded-xl shadow hover:bg-blue-500 transition"
                    >
                      Close
                    </button>
                  )}
                  <button
                    onClick={() => editTicket(ticket)}
                    className="bg-indigo-400 text-white px-3 py-1 rounded-xl shadow hover:bg-indigo-500 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteTicket(ticket.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded-xl shadow hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;
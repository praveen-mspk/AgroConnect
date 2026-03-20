import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Tractor } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const isActive = (path) =>
    location.pathname === path
      ? "text-green-600 font-semibold"
      : "text-gray-600 hover:text-green-600";

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const handleLinkClick = () => {
    setOpen(false); // auto close mobile menu
  };

  if (!user) return null;

  return (
    <nav className="bg-white shadow-md px-6 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src="/brand-logo.png" alt="AgroConnect Logo" className="h-10 w-10 object-contain rounded-full" />
          <span className="text-2xl font-bold text-green-700">
            AgroConnect
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center">

          {user.role === "FARMER" && (
            <>
              <Link to="/search" className={isActive("/search")}>
                Search Machines
              </Link>
              <Link to="/my-bookings" className={isActive("/my-bookings")}>
                My Bookings
              </Link>
            </>
          )}

          {user.role === "OWNER" && (
            <>
              <Link to="/add-machine" className={isActive("/add-machine")}>
                Add Machine
              </Link>
              <Link to="/my-machines" className={isActive("/my-machines")}>
                My Machines
              </Link>
              <Link
                to="/booking-requests"
                className={isActive("/booking-requests")}
              >
                Booking Requests
              </Link>
            </>
          )}

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Backdrop Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg md:hidden animate-slideDown z-50 p-4 space-y-3">

          {user.role === "FARMER" && (
            <>
              <Link to="/search" onClick={handleLinkClick} className="block">
                Search Machines
              </Link>
              <Link to="/my-bookings" onClick={handleLinkClick} className="block">
                My Bookings
              </Link>
            </>
          )}

          {user.role === "OWNER" && (
            <>
              <Link to="/add-machine" onClick={handleLinkClick} className="block">
                Add Machine
              </Link>
              <Link to="/my-machines" onClick={handleLinkClick} className="block">
                My Machines
              </Link>
              <Link
                to="/booking-requests"
                onClick={handleLinkClick}
                className="block"
              >
                Booking Requests
              </Link>
            </>
          )}

          <button
            onClick={handleLogout}
            className="w-full bg-red-500 text-white py-2 rounded"
          >
            Logout
          </button>
        </div>
      )}

    </nav>
  );
}

export default Navbar;
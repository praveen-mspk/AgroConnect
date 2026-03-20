import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function FarmerDashboard() {
  return (
    <>
      <Navbar/>

      <div className="max-w-6xl mx-auto p-10">
        <h1 className="text-3xl font-bold mb-8">
          Farmer Dashboard
        </h1>

        <div className="grid md:grid-cols-3 gap-6">

          <Link
            to="/search"
            className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition text-center"
          >
            <h2 className="text-xl font-semibold mb-2">
              Search Machines
            </h2>
            <p className="text-gray-600">
              Browse and book available equipment.
            </p>
          </Link>

          <Link
            to="/my-bookings"
            className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition text-center"
          >
            <h2 className="text-xl font-semibold mb-2">
              My Bookings
            </h2>
            <p className="text-gray-600">
              View and manage your bookings.
            </p>
          </Link>

          <Link
            to="/machine-requests"
            className="bg-green-50 border border-green-100 p-8 rounded-2xl shadow hover:shadow-lg transition text-center"
          >
            <h2 className="text-xl font-semibold mb-2 text-green-800">
              Request a Machine
            </h2>
            <p className="text-green-600">
              Can't find what you need? Request one!
            </p>
          </Link>

        </div>
      </div>
    </>
  );
}

export default FarmerDashboard;
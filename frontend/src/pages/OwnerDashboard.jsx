import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function OwnerDashboard() {
  return (
    <>
      <Navbar/>

      <div className="max-w-6xl mx-auto p-10">
        <h1 className="text-3xl font-bold mb-8">
          Owner Dashboard
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          <Link
            to="/add-machine"
            className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition text-center"
          >
            <h2 className="text-xl font-semibold mb-2">
              Add Machine
            </h2>
            <p className="text-gray-600">
              Register a new machine for rental.
            </p>
          </Link>

          <Link
            to="/my-machines"
            className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition text-center"
          >
            <h2 className="text-xl font-semibold mb-2">
              My Machines
            </h2>
            <p className="text-gray-600">
              Manage your listed equipment.
            </p>
          </Link>

          <Link
            to="/booking-requests"
            className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition text-center flex flex-col items-center justify-center"
          >
            <h2 className="text-xl font-semibold mb-2">
              Booking Requests
            </h2>
            <p className="text-gray-600">
              Approve or reject farmer requests.
            </p>
          </Link>

          <Link
            to="/extension-requests"
            className="bg-blue-50 border border-blue-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition text-center flex flex-col items-center justify-center"
          >
            <h2 className="text-xl font-semibold mb-2 text-blue-800">
              Extension Requests
            </h2>
            <p className="text-blue-600 opacity-80">
              Manage farmer requests to extend active bookings.
            </p>
          </Link>

          <Link
            to="/owner-machine-requests"
            className="bg-green-50 border border-green-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition text-center flex flex-col items-center justify-center"
          >
            <h2 className="text-xl font-semibold mb-2 text-green-800">
              Machine Demands
            </h2>
            <p className="text-green-600 opacity-80">
              See what farmers are requesting in the market.
            </p>
          </Link>

        </div>
      </div>
    </>
  );
}

export default OwnerDashboard;
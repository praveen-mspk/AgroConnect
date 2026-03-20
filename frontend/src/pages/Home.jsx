import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Tractor, ShieldCheck, Users } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Spinner from "../components/Spinner";

function Home() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      if (user.role === "OWNER") {
        navigate("/owner", { replace: true });
      } else if (user.role === "FARMER") {
        navigate("/farmer", { replace: true });
      }
    }
  }, [user]);

  if (loading) {
    return <Spinner fullScreen />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-green-300 flex flex-col">

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center flex-1 text-center px-6">
        <h1 className="text-5xl font-bold text-green-800 mb-6">
          AgroConnect Platform
        </h1>

        <p className="text-lg text-gray-700 max-w-2xl mb-8">
          Rent agricultural machines easily. Farmers access equipment.
          Owners earn from idle machinery.
        </p>

        <div className="space-x-4">
          <Link
            to="/login"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900 transition"
          >
            Register
          </Link>
        </div>
      </div>

      {/* Feature Section */}
      <div className="bg-white py-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6 text-center">

          <div className="p-6 shadow rounded-xl">
            <Tractor className="mx-auto text-green-600 mb-4" size={40} />
            <h3 className="font-semibold text-lg mb-2">
              Easy Machine Access
            </h3>
            <p className="text-gray-600">
              Browse available machines in your area.
            </p>
          </div>

          <div className="p-6 shadow rounded-xl">
            <Users className="mx-auto text-green-600 mb-4" size={40} />
            <h3 className="font-semibold text-lg mb-2">
              Owner Earnings
            </h3>
            <p className="text-gray-600">
              Monetize your agricultural equipment.
            </p>
          </div>

          <div className="p-6 shadow rounded-xl">
            <ShieldCheck className="mx-auto text-green-600 mb-4" size={40} />
            <h3 className="font-semibold text-lg mb-2">
              Secure Payments
            </h3>
            <p className="text-gray-600">
              Transparent and reliable payment system.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Home;
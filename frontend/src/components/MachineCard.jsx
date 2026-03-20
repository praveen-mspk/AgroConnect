import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { assetUrl } from "../api/api";

function MachineCard({ machine }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">

      <div className="h-48 bg-gray-100 flex items-center justify-center relative overflow-hidden group">
        {machine.images && machine.images.length > 0 ? (
          <img 
            src={assetUrl(machine.images[0])} 
            alt={machine.name} 
            className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
          />
        ) : (
          <span className="text-gray-400">No Image</span>
        )}
      </div>

      <div className="p-4 space-y-2">
        <h3 className="text-lg font-semibold text-gray-800">
          {machine.name}
        </h3>

        <p className="text-sm text-gray-500">
          {machine.category} • {machine.location}
        </p>

        {machine.averageRating !== undefined && (
          <div className="flex items-center gap-1 text-sm font-semibold text-gray-700">
            <Star size={16} className="text-yellow-500 fill-current" />
            <span>
              {machine.averageRating > 0 ? machine.averageRating.toFixed(1) : "New"}
            </span>
            <span className="text-gray-400 font-normal">
              ({machine.reviewCount} reviews)
            </span>
          </div>
        )}

        <p className="text-green-600 font-bold text-lg">
          ₹{machine.pricePerDay}/day
        </p>

        <Link
          to={`/machine/${machine.id}`}
          className="block text-center bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default MachineCard;
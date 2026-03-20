import { assetUrl } from "../api/api";

function OwnerMachineCard({ machine, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden flex flex-col">
      <div className="h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
        {machine.images && machine.images.length > 0 ? (
          <img 
            src={assetUrl(machine.images[0])} 
            alt={machine.name} 
            className="w-full h-full object-cover hover:scale-105 transition duration-300"
          />
        ) : (
          <span className="text-gray-400">No Image</span>
        )}
      </div>

      <div className="p-6 flex-1 flex flex-col">

      <h3 className="text-lg font-semibold mb-1">
        {machine.name || "Machine"}
      </h3>

      <p className="text-gray-500 text-sm">
        {machine.category || "Category"} • {machine.location || "Location"}
      </p>

      <p className="text-green-600 font-bold mt-2">
        ₹{machine.pricePerDay}/day
      </p>

      <button
        onClick={() => onDelete(machine.id)}
        className="mt-4 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
      >
        Delete Machine
      </button>

      </div>
    </div>
  );
}

export default OwnerMachineCard;
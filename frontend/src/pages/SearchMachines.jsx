import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import Navbar from "../components/Navbar";
import Spinner from "../components/Spinner";
import MachineCard from "../components/MachineCard";
import { apiFetch } from "../api/api";
import { useToast } from "../components/Toast";

function SearchMachines() {
  const { showToast } = useToast();

  const [machines, setMachines] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [locationLoading, setLocationLoading] = useState(false);

  const handleNearMe = () => {
    if (!navigator.geolocation) {
      showToast("Geolocation is not supported by your browser", "error");
      return;
    }

    setLocationLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          if (!res.ok) throw new Error("Failed to fetch location data");
          const data = await res.json();
          
          const city = data.address?.city || data.address?.state_district || data.address?.county || data.address?.state;
          if (city) {
            setSearch(city);
            showToast(`Found location: ${city}`, "success");
          } else {
            showToast("Could not determine your exact city", "error");
          }
        } catch (err) {
          showToast("Error fetching location details", "error");
        } finally {
          setLocationLoading(false);
        }
      },
      (err) => {
        setLocationLoading(false);
        showToast("Location permission denied", "error");
      }
    );
  };

  useEffect(() => {
    const fetchMachines = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await apiFetch("/machines");
        setMachines(data);
        setFiltered(data);
      } catch (err) {
        setError(err.message);
        showToast(err.message, "error");
      } finally {
        setLoading(false);
      }
    };

    fetchMachines();
  }, []);

  useEffect(() => {
    const result = machines.filter((m) =>
      (m.name?.toLowerCase() || "").includes(search.toLowerCase()) ||
      (m.location?.toLowerCase() || "").includes(search.toLowerCase())
    );

    setFiltered(result);
  }, [search, machines]);

  return (
    <>
      <Navbar />

      {loading && <Spinner fullScreen />}

      <div className="max-w-7xl mx-auto px-6 py-10">

        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Available Machines
        </h1>

        {/* Search Bar & Location Button */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <input
            type="text"
            placeholder="Search by name or location..."
            className="flex-1 border rounded-lg p-3 focus:ring-2 focus:ring-green-500 outline-none md:max-w-md"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            onClick={handleNearMe}
            disabled={locationLoading}
            className="flex items-center justify-center gap-2 bg-green-100 hover:bg-green-200 text-green-700 px-6 py-3 rounded-lg font-semibold transition disabled:opacity-50"
          >
            <MapPin size={20} />
            {locationLoading ? "Locating..." : "Near Me"}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-100 text-red-600 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Empty State */}
        {!loading && filtered.length === 0 && (
          <div className="text-center text-gray-500 mt-10">
            No machines found.
          </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filtered.map((machine) => (
            <MachineCard key={machine.id} machine={machine} />
          ))}
        </div>
      </div>
    </>
  );
}

export default SearchMachines;
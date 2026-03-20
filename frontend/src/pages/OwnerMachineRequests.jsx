import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { getOpenDemands, acceptDemand } from "../services/machineRequestService";
import { useToast } from "../components/Toast";

function OwnerMachineRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const fetchRequests = async () => {
    try {
      const data = await getOpenDemands();
      setRequests(data);
    } catch (err) {
      showToast(err.message || "Failed to load machine demands", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleAccept = async (id) => {
    try {
      await acceptDemand(id);
      showToast("Demand accepted! You can now add this machine to your inventory.", "success");
      fetchRequests(); // Refresh list
    } catch (err) {
      showToast(err.message || "Failed to accept demand", "error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto p-10">
        <h1 className="text-3xl font-bold mb-8">Farmer Machine Demands</h1>

        {loading ? (
          <p className="text-gray-500">Loading demands...</p>
        ) : requests.length === 0 ? (
          <p className="text-gray-500">There are no open machine demands right now.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {requests.map((request) => (
              <div key={request.id} className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                <h3 className="text-xl font-bold mb-2 text-green-700">{request.machineName}</h3>
                <div className="space-y-2 mb-4">
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-gray-800">Category:</span> {request.category}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-gray-800">Location:</span> {request.location}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-gray-800">Needed By:</span> {request.requiredDate}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-gray-800">Requested By:</span> {request.farmerName}
                  </p>
                </div>

                {request.description && (
                  <div className="mb-4 bg-gray-50 p-3 rounded-lg text-sm text-gray-700 italic border border-gray-100">
                    "{request.description}"
                  </div>
                )}
                
                <button
                  onClick={() => handleAccept(request.id)}
                  className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-semibold"
                >
                  Accept & Mark Resolved
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default OwnerMachineRequests;

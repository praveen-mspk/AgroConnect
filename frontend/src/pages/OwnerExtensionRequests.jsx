import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { getOwnerExtensionRequests, approveExtension, rejectExtension } from "../services/extensionService";
import { useToast } from "../components/Toast";

function OwnerExtensionRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const fetchRequests = async () => {
    try {
      const data = await getOwnerExtensionRequests();
      setRequests(data);
    } catch (err) {
      showToast(err.message || "Failed to load extension requests", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleApprove = async (id) => {
    try {
      await approveExtension(id);
      showToast("Extension approved successfully!", "success");
      fetchRequests(); // Refresh list
    } catch (err) {
      showToast(err.message || "Failed to approve extension", "error");
    }
  };

  const handleReject = async (id) => {
    try {
      await rejectExtension(id);
      showToast("Extension rejected successfully", "success");
      fetchRequests(); // Refresh list
    } catch (err) {
      showToast(err.message || "Failed to reject extension", "error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto p-10">
        <h1 className="text-3xl font-bold mb-8">Pending Extension Requests</h1>

        {loading ? (
          <p className="text-gray-500">Loading requests...</p>
        ) : requests.length === 0 ? (
          <p className="text-gray-500">No pending extension requests found.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {requests.map((request) => (
              <div key={request.id} className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                <h3 className="text-lg font-semibold mb-2">{request.machineName}</h3>
                <p className="text-gray-600 mb-1">
                  <strong>Farmer:</strong> {request.farmerName} ({request.farmerPhone})
                </p>
                <p className="text-gray-600 mb-1">
                  <strong>Requested Extension:</strong> {request.requestedDays} {request.requestedDays === 1 ? 'Day' : 'Days'}
                </p>
                {request.reason && (
                  <p className="text-gray-600 mb-4 italic">
                    <strong>Reason:</strong> "{request.reason}"
                  </p>
                )}
                
                <div className="flex gap-4 mt-4">
                  <button
                    onClick={() => handleApprove(request.id)}
                    className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-semibold"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => handleReject(request.id)}
                    className="flex-1 bg-red-100 text-red-600 py-2 rounded-lg hover:bg-red-200 transition font-semibold"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default OwnerExtensionRequests;

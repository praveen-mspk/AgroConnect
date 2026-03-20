import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { getMyDemands, createMachineDemand } from "../services/machineRequestService";
import { useToast } from "../components/Toast";

function FarmerMachineRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    machineName: "",
    category: "",
    location: "",
    description: "",
    requiredDate: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchRequests = async () => {
    try {
      const data = await getMyDemands();
      setRequests(data);
    } catch (err) {
      showToast(err.message || "Failed to load requests", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await createMachineDemand(formData);
      showToast("Demand request submitted successfully!", "success");
      setIsFormOpen(false);
      setFormData({
        machineName: "",
        category: "",
        location: "",
        description: "",
        requiredDate: ""
      });
      fetchRequests(); // Refresh list
    } catch (err) {
      showToast(err.message || "Failed to submit request", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const statusColor = {
    OPEN: "text-blue-600",
    ACCEPTED: "text-green-600",
    CLOSED: "text-gray-600",
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto p-10">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">My Machine Requests</h1>
          <button
            onClick={() => setIsFormOpen(!isFormOpen)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            {isFormOpen ? "Cancel" : "Request a Machine"}
          </button>
        </div>

        {isFormOpen && (
          <div className="bg-white p-6 rounded-2xl shadow mb-8">
            <h2 className="text-xl font-bold mb-4">Submit a Request for a New Machine</h2>
            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-1">Machine Name *</label>
                <input
                  type="text"
                  name="machineName"
                  value={formData.machineName}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Rice Harvester"
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-green-500"
                />
              </div>
              
              <div>
                <label className="block text-gray-700 mb-1">Category *</label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Harvesting"
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-1">Location *</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Thanjavur"
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-1">Required Date *</label>
                <input
                  type="date"
                  name="requiredDate"
                  value={formData.requiredDate}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-gray-700 mb-1">Description (Optional)</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Additional details..."
                  rows="3"
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-green-500"
                ></textarea>
              </div>

              <div className="md:col-span-2 flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`px-6 py-2 rounded-lg text-white font-semibold ${
                    isSubmitting ? "bg-green-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
                  }`}
                >
                  {isSubmitting ? "Submitting..." : "Submit Request"}
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <p className="text-gray-500">Loading your requests...</p>
        ) : requests.length === 0 ? (
          <p className="text-gray-500">You haven't requested any machines yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {requests.map((request) => (
              <div key={request.id} className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold">{request.machineName}</h3>
                  <span className={`font-semibold ${statusColor[request.status]}`}>
                    {request.status}
                  </span>
                </div>
                <p className="text-gray-600 mb-1"><strong>Category:</strong> {request.category}</p>
                <p className="text-gray-600 mb-1"><strong>Location:</strong> {request.location}</p>
                <p className="text-gray-600 mb-1"><strong>Required:</strong> {request.requiredDate}</p>
                {request.description && (
                  <p className="text-gray-600 mt-2 bg-gray-50 p-2 rounded italic">
                    {request.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default FarmerMachineRequests;

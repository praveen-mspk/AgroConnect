import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Spinner from "../components/Spinner";
import BookingRequestCard from "../components/BookingRequestCard";
import { apiFetch } from "../api/api";
import { useToast } from "../components/Toast";

function BookingRequests() {
  const { showToast } = useToast();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadRequests = async () => {
    setLoading(true);
    setError("");

    try {
      const allBookings = await apiFetch("/bookings/owner");
      setRequests(allBookings);

    } catch (err) {
      setError(err.message);
      showToast(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const approve = async (id) => {
    try {
      await apiFetch(`/bookings/${id}/approve`, { method: "PUT" });
      showToast("Booking approved", "success");
      loadRequests();
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  const reject = async (id) => {
    try {
      await apiFetch(`/bookings/${id}/reject`, { method: "PUT" });
      showToast("Booking rejected", "success");
      loadRequests();
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  const handlePaymentReceived = async (id) => {
    try {
      await apiFetch(`/payments/booking/${id}/offline-paid`, { method: "PUT" });
      showToast("Payment confirmed! Booking is now active.", "success");
      loadRequests();
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  return (
    <>
      <Navbar />

      {loading && <Spinner fullScreen />}

      <div className="max-w-6xl mx-auto p-10">
        <h1 className="text-3xl font-bold mb-6">
          Booking Requests
        </h1>

        {error && (
          <div className="bg-red-100 text-red-600 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {!loading && requests.length === 0 && (
          <div className="text-gray-500 text-center mt-10">
            No booking requests yet.
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          {requests.map((r) => (
            <BookingRequestCard
              key={r.id}
              booking={r}
              machineName={r.machineName}
              onApprove={approve}
              onReject={reject}
              onPaymentReceived={handlePaymentReceived}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default BookingRequests;
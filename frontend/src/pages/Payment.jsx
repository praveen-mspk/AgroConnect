import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Spinner from "../components/Spinner";
import { apiFetch } from "../api/api";
import { useToast } from "../components/Toast";

function Payment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [booking, setBooking] = useState(null);
  const [paymentType, setPaymentType] = useState("ONLINE");
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const data = await apiFetch(`/bookings/${id}`);

        if (!data) {
          setError("Booking not found.");
          return;
        }

        if (data.status !== "APPROVED") {
          setError("Payment not allowed for this booking.");
          return;
        }

        setBooking(data);
      } catch (err) {
        setError(err.message);
        showToast(err.message, "error");
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [id]);

  const handlePayment = async (e) => {
    e.preventDefault();
    setProcessing(true);

    try {
      const response = await apiFetch(`/payments/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentType }),
      });

      if (paymentType === "ONLINE") {
        if (response.checkoutUrl) {
           showToast("Redirecting to Stripe checkout...", "success");
           window.location.href = response.checkoutUrl;
        } else {
           throw new Error("Checkout URL missing from server response.");
        }
      } else {
        showToast("Offline payment recorded. Pending owner approval.", "success");
        navigate("/farmer/my-bookings");
      }

    } catch (err) {
      showToast(err.message || "Payment failed", "error");
      setProcessing(false); // only re-enable if error, redirect will unload the page
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <Spinner fullScreen />
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <div className="max-w-xl mx-auto p-10">
          <div className="bg-red-100 text-red-600 p-4 rounded-lg text-center">
            {error}
          </div>
        </div>
      </>
    );
  }

  if (!booking) return null;

  return (
    <>
      <Navbar />

      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
        <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl">

          <h2 className="text-2xl font-bold mb-6">
            Complete Payment
          </h2>

          {/* Booking Summary */}
          <div className="mb-6 text-sm space-y-2">
            <p><strong>Machine:</strong> {booking.machineName}</p>
            <p><strong>Dates:</strong> {booking.startDate} → {booking.endDate}</p>
            <p><strong>Quantity:</strong> {booking.quantity}</p>
            <p className="text-green-600 font-bold">
              Total: ₹{booking.totalPrice}
            </p>
          </div>

          <form onSubmit={handlePayment} className="space-y-4">

            <select
              value={paymentType}
              onChange={(e) => setPaymentType(e.target.value)}
              className="w-full border rounded-lg p-3"
            >
              <option value="ONLINE">Online Payment</option>
              <option value="OFFLINE">Offline Payment</option>
            </select>

            <button
              disabled={processing}
              className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition disabled:opacity-50"
            >
              {processing ? "Processing..." : "Confirm Payment"}
            </button>

          </form>

        </div>
      </div>
    </>
  );
}

export default Payment;
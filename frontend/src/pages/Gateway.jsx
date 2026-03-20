import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Spinner from "../components/Spinner";
import { apiFetch } from "../api/api";
import { useToast } from "../components/Toast";

function Gateway() {
  const { paymentId } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  const completePayment = async (status) => {
    if (!paymentId) {
      setError("Invalid payment session.");
      return;
    }

    setProcessing(true);
    setError("");

    try {
      await apiFetch(
        `/payments/${paymentId}/complete?status=${status}`,
        { method: "PUT" }
      );

      if (status === "SUCCESS") {
        showToast("Payment successful", "success");
      } else {
        showToast("Payment failed", "error");
      }

      navigate("/my-bookings");

    } catch (err) {
      setError(err.message);
      showToast(err.message, "error");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <>
      <Navbar />

      {processing && <Spinner fullScreen />}

      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
        <div className="bg-white p-10 rounded-2xl shadow-xl text-center w-full max-w-md">

          <h2 className="text-2xl font-bold mb-6">
            Simulated Payment Gateway
          </h2>

          {error && (
            <div className="bg-red-100 text-red-600 p-3 rounded mb-4">
              {error}
            </div>
          )}

          <div className="space-y-4">

            <button
              disabled={processing}
              onClick={() => completePayment("SUCCESS")}
              className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition disabled:opacity-50"
            >
              Simulate Success
            </button>

            <button
              disabled={processing}
              onClick={() => completePayment("FAILED")}
              className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition disabled:opacity-50"
            >
              Simulate Failure
            </button>

          </div>

        </div>
      </div>
    </>
  );
}

export default Gateway;
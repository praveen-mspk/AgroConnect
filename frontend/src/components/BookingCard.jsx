import { useState } from "react";
import { useNavigate } from "react-router-dom";
import UploadConditionModal from "./UploadConditionModal";
import MachineConditionDetails from "./MachineConditionDetails";
import { submitConditionReport } from "../api/conditionService";
import { useToast } from "./Toast";
import ExtensionRequestModal from "./ExtensionRequestModal";
import { requestExtension } from "../services/extensionService";

function BookingCard({ booking }) {
  const navigate = useNavigate();
  const { showToast } = useToast();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isExtensionModalOpen, setIsExtensionModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmittingExtension, setIsSubmittingExtension] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const goToPayment = () => {
    navigate(`/payment/${booking.id}`);
  };

  const statusColor = {
    APPROVED: "text-green-600",
    REJECTED: "text-red-600",
    PENDING: "text-yellow-600",
    PAID: "text-blue-600",
    PAYMENT_PENDING: "text-orange-600",
  };

  const handleUploadCondition = async (formData) => {
    setIsSubmitting(true);
    try {
        await submitConditionReport(booking.id, formData);
        
        showToast("Condition report submitted successfully!", "success");
        setIsModalOpen(false);
        setRefreshKey(prev => prev + 1); // Trigger re-render of details
    } catch (err) {
        showToast(err.message || "Failed to submit condition report", "error");
    } finally {
        setIsSubmitting(false);
    }
  };

  const handleExtensionRequest = async (extensionData) => {
    setIsSubmittingExtension(true);
    try {
      await requestExtension(booking.id, extensionData);
      showToast("Extension request sent successfully!", "success");
      setIsExtensionModalOpen(false);
    } catch (err) {
      showToast(err.message || "Failed to send extension request", "error");
    } finally {
      setIsSubmittingExtension(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">

      <h3 className="text-lg font-semibold mb-2">
        {booking.machineName || "Machine"}
      </h3>

      <p className="text-gray-600">
        {booking.startDate} → {booking.endDate}
      </p>

      <p className="mt-1">Quantity: {booking.quantity}</p>

      <p className="font-bold text-green-600 mt-1">
        ₹{booking.totalPrice}
      </p>

      <p className="mt-2">
        Status:{" "}
        <span
          className={`font-semibold ${
            statusColor[booking.status] || "text-gray-600"
          }`}
        >
          {booking.status}
        </span>
      </p>

      {booking.status === "APPROVED" && (
        <button
          onClick={goToPayment}
          className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Pay Now
        </button>
      )}

      {(booking.status === "APPROVED" || booking.status === "PAID" || booking.status === "PAYMENT_PENDING") && (
        <button
            onClick={() => setIsModalOpen(true)}
            className="mt-3 w-full border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50 transition"
        >
            Upload Machine Condition
        </button>
      )}

      {(booking.status === "APPROVED" || booking.status === "PAID" || booking.status === "IN_PROGRESS" || booking.status === "PAYMENT_PENDING") && (
        <button
            onClick={() => setIsExtensionModalOpen(true)}
            className="mt-3 w-full border border-blue-300 text-blue-700 bg-blue-50 py-2 rounded-lg hover:bg-blue-100 transition"
        >
            Request Extension
        </button>
      )}

      <MachineConditionDetails key={refreshKey} bookingId={booking.id} />

      <UploadConditionModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleUploadCondition}
        isSubmitting={isSubmitting}
      />

      <ExtensionRequestModal 
        isOpen={isExtensionModalOpen}
        onClose={() => setIsExtensionModalOpen(false)}
        onSubmit={handleExtensionRequest}
        isSubmitting={isSubmittingExtension}
      />
    </div>
  );
}

export default BookingCard;
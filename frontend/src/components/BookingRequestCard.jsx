import MachineConditionDetails from "./MachineConditionDetails";

function BookingRequestCard({
  booking,
  machineName,
  onApprove,
  onReject,
  onPaymentReceived,
}) {
  const statusColor = {
    APPROVED: "text-green-600",
    REJECTED: "text-red-600",
    PENDING: "text-yellow-600",
    PAID: "text-blue-600",
    PAYMENT_PENDING: "text-orange-600",
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">

      <h3 className="text-lg font-semibold mb-2">
        {machineName || "Machine"}
      </h3>

      <div className="text-sm text-gray-600 space-y-1">
        <p><strong>Farmer:</strong> {booking.farmerName || "N/A"}</p>
        <p><strong>Quantity:</strong> {booking.quantity}</p>
        <p>
          <strong>Dates:</strong> {booking.startDate} → {booking.endDate}
        </p>
      </div>

      <p className="mt-3">
        <strong>Status:</strong>{" "}
        <span
          className={`font-semibold ${
            statusColor[booking.status] || "text-gray-600"
          }`}
        >
          {booking.status}
        </span>
      </p>

      {booking.status === "PENDING" && (
        <div className="mt-4 flex gap-3">
          <button
            onClick={() => onApprove(booking.id)}
            className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
          >
            Approve
          </button>

          <button
            onClick={() => onReject(booking.id)}
            className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
          >
            Reject
          </button>
        </div>
      )}

      {booking.status === "PAYMENT_PENDING" && onPaymentReceived && (
        <div className="mt-4">
          <button
            onClick={() => onPaymentReceived(booking.id)}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            Payment Received
          </button>
        </div>
      )}

      <MachineConditionDetails bookingId={booking.id} />
    </div>
  );
}

export default BookingRequestCard;
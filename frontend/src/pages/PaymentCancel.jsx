import { useSearchParams, useNavigate } from "react-router-dom";
import { XCircle, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { apiFetch } from "../api/api";

const PaymentCancel = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const paymentId = searchParams.get("payment_id");
    const [status, setStatus] = useState("Canceling payment...");
    const [statusType, setStatusType] = useState("loading"); // loading, done, error

    useEffect(() => {
        if (!paymentId) {
            setStatus("Invalid payment details.");
            return;
        }

        const cancelPayment = async () => {
             try {
                await apiFetch(`/payments/${paymentId}/complete?status=FAILED`, {
                    method: "PUT",
                });
                setStatus("Your payment has been successfully canceled.");
                setStatusType("done");
             } catch (err) {
                 console.error("Cancel payment error", err);
                 setStatus("Failed to update status, but payment was canceled.");
                 setStatusType("error");
             }
        }

        cancelPayment();
    }, [paymentId]);

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
            <div className="bg-white rounded-2xl shadow-xl p-8 text-center max-w-md w-full">
                {statusType === "loading" && <Loader2 size={80} className="text-gray-500 mx-auto mb-6 animate-spin" />}
                {(statusType === "done" || statusType === "error") && <XCircle size={80} className="text-red-500 mx-auto mb-6" />}

                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                    {statusType === "loading" ? "Canceling Payment" : "Payment Canceled"}
                </h2>
                <p className="text-gray-500 text-lg mb-8">{status}</p>
                 <div className="flex justify-center gap-4">
                    <button 
                        className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg transition-colors"
                        onClick={() => navigate("/my-bookings")}
                    >
                        My Bookings
                    </button>
                    <button 
                        className="border border-gray-300 hover:bg-gray-100 text-gray-700 font-medium px-6 py-2.5 rounded-lg transition-colors"
                        onClick={() => navigate("/farmer")}
                    >
                        Home
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PaymentCancel;

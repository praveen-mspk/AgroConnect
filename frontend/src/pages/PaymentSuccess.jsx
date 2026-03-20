import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";
import { apiFetch } from "../api/api";

const PaymentSuccess = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [status, setStatus] = useState("Processing...");
    const [statusType, setStatusType] = useState("loading"); // loading, success, error

    const sessionId = searchParams.get("session_id");
    const paymentId = searchParams.get("payment_id");

    useEffect(() => {
        if (!sessionId || !paymentId) {
            setStatus("Invalid payment details.");
            return;
        }

        const verifyPayment = async () => {
            try {
                const response = await apiFetch(`/payments/${paymentId}/complete?status=PAID`, {
                    method: "PUT",
                });
                
                if (response.message) {
                    setStatus("Your payment has been successfully processed.");
                    setStatusType("success");
                } else {
                    setStatus("Failed to verify payment with the server.");
                    setStatusType("error");
                }
            } catch (err) {
                console.error("Payment verification error:", err);
                setStatus("An error occurred while verifying the payment.");
                setStatusType("error");
            }
        };

        verifyPayment();
    }, [sessionId, paymentId]);

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
            <div className="bg-white rounded-2xl shadow-xl p-8 text-center max-w-md w-full">
                {statusType === "loading" && <Loader2 size={80} className="text-blue-500 mx-auto mb-6 animate-spin" />}
                {statusType === "success" && <CheckCircle size={80} className="text-green-500 mx-auto mb-6" />}
                {statusType === "error" && <XCircle size={80} className="text-red-500 mx-auto mb-6" />}

                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                    {statusType === "loading" ? "Verifying Payment" : 
                     statusType === "success" ? "Payment Successful" : "Verification Failed"}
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

export default PaymentSuccess;

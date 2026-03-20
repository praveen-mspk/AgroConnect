import API_BASE, { getAuthHeader } from "./api";

export const makePayment = async (bookingId, data) => {
  const res = await fetch(`${API_BASE}/payments/${bookingId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Payment failed");
  return await res.json();
};
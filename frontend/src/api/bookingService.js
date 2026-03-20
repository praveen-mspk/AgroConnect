import API_BASE, { getAuthHeader } from "./api";

export const createBooking = async (machineId, data) => {
  const res = await fetch(`${API_BASE}/bookings/${machineId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Booking failed");
  return await res.json();
};

export const getMyBookings = async () => {
  const res = await fetch(`${API_BASE}/bookings/my`, {
    headers: getAuthHeader(),
  });

  if (!res.ok) throw new Error("Failed to fetch bookings");
  return await res.json();
};
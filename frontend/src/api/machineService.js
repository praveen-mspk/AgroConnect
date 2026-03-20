import API_BASE, { getAuthHeader } from "./api";

export const getAllMachines = async () => {
  const res = await fetch(`${API_BASE}/machines`);
  if (!res.ok) throw new Error("Failed to fetch machines");
  return await res.json();
};

export const createMachine = async (data) => {
  const res = await fetch(`${API_BASE}/machines`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Failed to create machine");
  return await res.json();
};
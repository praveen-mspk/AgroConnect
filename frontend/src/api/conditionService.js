import { apiFetch } from "./api";

export const uploadConditionImage = async (bookingId, file) => {
    const formData = new FormData();
    formData.append("file", file);

    return await apiFetch(`/upload/condition/${bookingId}`, {
        method: "POST",
        body: formData,
        // Don't set Content-Type header manually for FormData, fetch will do it with boundary
    });
};

export const submitConditionReport = async (bookingId, conditionData) => {
    return await apiFetch(`/conditions/${bookingId}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(conditionData),
    });
};

export const getConditionReport = async (bookingId) => {
    return await apiFetch(`/conditions/${bookingId}`);
};

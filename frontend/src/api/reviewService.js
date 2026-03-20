import { apiFetch } from "./api";

export const getMachineReviews = async (machineId) => {
    return await apiFetch(`/reviews/${machineId}`);
};

export const submitReview = async (machineId, reviewData) => {
    return await apiFetch(`/reviews/${machineId}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(reviewData),
    });
};

import { apiFetch } from '../api/api';

export const requestExtension = async (bookingId, extensionData) => {
    return await apiFetch(`/extensions/${bookingId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(extensionData),
    });
};

export const getOwnerExtensionRequests = async () => {
    return await apiFetch('/extensions/owner');
};

export const approveExtension = async (extensionId) => {
    return await apiFetch(`/extensions/${extensionId}/approve`, {
        method: 'PUT',
    });
};

export const rejectExtension = async (extensionId) => {
    return await apiFetch(`/extensions/${extensionId}/reject`, {
        method: 'PUT',
    });
};

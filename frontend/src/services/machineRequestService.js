import { apiFetch } from '../api/api';

export const createMachineDemand = async (demandData) => {
    return await apiFetch(`/machine-requests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(demandData),
    });
};

export const getOpenDemands = async () => {
    return await apiFetch('/machine-requests');
};

export const getMyDemands = async () => {
    return await apiFetch('/machine-requests/me');
};

export const acceptDemand = async (demandId) => {
    return await apiFetch(`/machine-requests/${demandId}/accept`, {
        method: 'PUT',
    });
};

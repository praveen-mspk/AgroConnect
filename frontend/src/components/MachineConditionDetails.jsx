import React, { useEffect, useState } from "react";
import { getConditionReport } from "../api/conditionService";
import { assetUrl } from "../api/api";

export default function MachineConditionDetails({ bookingId }) {
    const [condition, setCondition] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchCondition = async () => {
            try {
                const data = await getConditionReport(bookingId);
                setCondition(data);
            } catch (err) {
                // Ignore 404s as it just means no report exists
                if (!err.message.includes("404") && !err.message.includes("not found")) {
                    setError("Failed to load condition report");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchCondition();
    }, [bookingId]);

    if (loading) return <div className="text-sm text-gray-500 mt-4">Checking for condition report...</div>;
    if (error) return <div className="text-sm text-red-500 mt-4">{error}</div>;
    if (!condition) return null; // No condition report exists yet

    return (
        <div className="mt-4 border-t pt-4">
            <h4 className="font-semibold text-gray-800 mb-2">Machine Condition Report</h4>
            <div className="bg-gray-50 p-3 rounded-lg text-sm space-y-2">
                <p><strong>Damaged Part:</strong> {condition.damagedPartName}</p>
                <p><strong>Description:</strong> {condition.description}</p>
                {condition.note && <p><strong>Note:</strong> {condition.note}</p>}
                
                {condition.images && condition.images.length > 0 && (
                    <div className="mt-3">
                        <p className="font-medium text-gray-700 mb-2">Photos:</p>
                        <div className="flex flex-wrap gap-2">
                            {condition.images.map((img, idx) => (
                                <img 
                                    key={idx} 
                                    src={assetUrl(img)} 
                                    alt={`Damage ${idx + 1}`} 
                                    className="w-24 h-24 object-cover rounded shadow-sm border"
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Spinner from "../components/Spinner";
import OwnerMachineCard from "../components/OwnerMachineCard";
import { apiFetch } from "../api/api";
import { useToast } from "../components/Toast";

function MyMachines() {
  const { showToast } = useToast();

  const [machines, setMachines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMachines = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await apiFetch("/machines/owner");
      setMachines(data);
    } catch (err) {
      setError(err.message);
      showToast(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMachines();
  }, []);

  const deleteMachine = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this machine?"
    );

    if (!confirmDelete) return;

    try {
      await apiFetch(`/machines/${id}`, {
        method: "DELETE",
      });

      showToast("Machine deleted successfully", "success");
      fetchMachines();
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  return (
    <>
      <Navbar />

      {loading && <Spinner fullScreen />}

      <div className="max-w-6xl mx-auto p-10">
        <h1 className="text-3xl font-bold mb-6">
          My Machines
        </h1>

        {error && (
          <div className="bg-red-100 text-red-600 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {!loading && machines.length === 0 && (
          <div className="text-center text-gray-500 mt-10">
            You have not added any machines yet.
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-6">
          {machines.map((machine) => (
            <OwnerMachineCard
              key={machine.id}
              machine={machine}
              onDelete={deleteMachine}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default MyMachines;
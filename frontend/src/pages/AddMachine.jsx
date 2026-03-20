import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Spinner from "../components/Spinner";
import API_BASE, { apiFetch } from "../api/api";
import { useToast } from "../components/Toast";

function AddMachine() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: "",
    category: "",
    description: "",
    pricePerDay: "",
    operatorCharge: "",
    totalQuantity: "",
    location: "",
  });

  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const machine = await apiFetch("/machines", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          pricePerDay: parseFloat(form.pricePerDay),
          operatorCharge: parseFloat(form.operatorCharge),
          totalQuantity: parseInt(form.totalQuantity, 10),
        }),
      });

      // Upload files
      for (let file of files) {
        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch(
          `${API_BASE}/upload/${machine.id}`,
          {
            method: "POST",
            body: formData,
            credentials: "include",
          }
        );

        if (!response.ok) {
          throw new Error("Failed to upload one or more files");
        }
      }

      showToast("Machine added successfully", "success");
      navigate("/my-machines");

    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      {loading && <Spinner fullScreen />}

      <div className="max-w-3xl mx-auto p-10">
        <div className="bg-white p-8 rounded-2xl shadow-xl">
          <h1 className="text-2xl font-bold mb-6">
            Add New Machine
          </h1>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Machine Name */}
            <div>
              <label className="block mb-1 font-medium">
                Machine Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
                required
              />
            </div>

            {/* Category */}
            <div>
              <label className="block mb-1 font-medium">
                Category
              </label>
              <input
                type="text"
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block mb-1 font-medium">
                Description
              </label>
              <textarea
                name="description"
                rows="4"
                value={form.description}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
                required
              />
            </div>

            {/* Price Per Day */}
            <div>
              <label className="block mb-1 font-medium">
                Price Per Hour (₹)
              </label>
              <input
                type="number"
                name="pricePerDay"
                value={form.pricePerDay}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
                min="0"
                required
              />
            </div>

            {/* Operator Charge */}
            <div>
              <label className="block mb-1 font-medium">
                Operator Charge (₹)
              </label>
              <input
                type="number"
                name="operatorCharge"
                value={form.operatorCharge}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
                min="0"
                required
              />
            </div>

            {/* Total Quantity */}
            <div>
              <label className="block mb-1 font-medium">
                Total Quantity
              </label>
              <input
                type="number"
                name="totalQuantity"
                value={form.totalQuantity}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
                min="1"
                required
              />
            </div>

            {/* Location */}
            <div>
              <label className="block mb-1 font-medium">
                Location
              </label>
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
                required
              />
            </div>

            {/* File Upload */}
            <div>
              <label className="block mb-1 font-medium">
                Upload Images / Videos
              </label>
              <input
                type="file"
                multiple
                onChange={(e) => setFiles(e.target.files)}
                className="w-full"
              />
            </div>

            <button
              disabled={loading}
              className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition disabled:opacity-50"
            >
              {loading ? "Adding Machine..." : "Add Machine"}
            </button>

          </form>
        </div>
      </div>
    </>
  );
}

export default AddMachine;
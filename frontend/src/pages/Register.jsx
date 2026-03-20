import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { apiFetch } from "../api/api";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "OWNER",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      await apiFetch("/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      navigate("/login");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 to-green-300">
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-[420px]">
        <div className="flex flex-col items-center mb-6">
          <img src="/brand-logo.png" alt="AgroConnect" className="h-16 w-16 object-contain mb-2 rounded-full shadow-sm" />
          <h2 className="text-3xl font-bold text-center text-green-700">
            Create Account
          </h2>
        </div>

        {error && (
          <div className="bg-red-100 text-red-700 p-2 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            type="text"
            placeholder="Full Name"
            autoComplete="off"
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-500 outline-none"
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            autoComplete="off"
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-500 outline-none"
            onChange={handleChange}
            required
          />

          <input
            name="phone"
            type="text"
            placeholder="Phone Number"
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-500 outline-none"
            onChange={handleChange}
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            autoComplete="new-password"
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-500 outline-none"
            onChange={handleChange}
            required
          />

          <select
            name="role"
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-500 outline-none"
            onChange={handleChange}
            value={form.role}
          >
            <option value="OWNER">Owner</option>
            <option value="FARMER">Farmer</option>
          </select>

          <button
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg transition duration-200"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        <p className="text-sm text-center mt-4 text-gray-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-green-700 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
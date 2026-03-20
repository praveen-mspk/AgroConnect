import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import BookingCard from "../components/BookingCard";
import { apiFetch } from "../api/api";
import Spinner from "../components/Spinner";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const data = await apiFetch("/bookings/my");
        setBookings(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto p-10">
        <h1 className="text-3xl font-bold mb-6">
          My Bookings
        </h1>

        {loading && <Spinner />}

        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded mb-4">
            {error}
          </div>
        )}

        {!loading && bookings.length === 0 && (
          <div className="text-gray-500">
            You have no bookings yet.
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          {bookings.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default MyBookings;
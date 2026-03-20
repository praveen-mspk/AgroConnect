import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Spinner from "../components/Spinner";
import { apiFetch, assetUrl } from "../api/api";
import { getMachineReviews, submitReview } from "../api/reviewService";
import { useToast } from "../components/Toast";
import { useAuth } from "../context/AuthContext";
import { Star } from "lucide-react";

function MachineDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { user } = useAuth();

  const [machine, setMachine] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Review Form State
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  const [selectedMedia, setSelectedMedia] = useState(null);

  const [booking, setBooking] = useState({
    quantity: 1,
    startDate: "",
    endDate: "",
    operatorRequired: false,
  });

  const fetchData = async () => {
    try {
      const [machineData, reviewsData] = await Promise.all([
        apiFetch(`/machines/${id}`),
        getMachineReviews(id)
      ]);
      setMachine(machineData);
      setReviews(reviewsData);

      if (machineData.images?.length > 0) {
        setSelectedMedia({ type: "image", url: machineData.images[0] });
      } else if (machineData.videos?.length > 0) {
        setSelectedMedia({ type: "video", url: machineData.videos[0] });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const handleBookingChange = (e) => {
    const { name, value, type, checked } = e.target;
    setBooking({
      ...booking,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await apiFetch(`/bookings/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...booking,
          quantity: parseInt(booking.quantity, 10),
        }),
      });

      showToast("Booking request sent successfully", "success");
      navigate("/my-bookings");

    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setSubmittingReview(true);
    try {
      await submitReview(id, { rating, comment });
      showToast("Review submitted successfully", "success");
      setRating(5);
      setComment("");
      fetchData(); // Refresh to show new review and updated average
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <Spinner fullScreen />
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <div className="max-w-4xl mx-auto p-10">
          <div className="bg-red-100 text-red-600 p-4 rounded-lg text-center">
            {error}
          </div>
        </div>
      </>
    );
  }

  if (!machine) return null;

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-2 gap-10">

          {/* MEDIA SECTION */}
          <div>
            <div className="h-96 bg-black rounded-xl flex items-center justify-center mb-4 overflow-hidden">
              {selectedMedia?.type === "image" && (
                <img
                  src={assetUrl(selectedMedia.url)}
                  alt=""
                  className="max-h-full object-contain"
                />
              )}

              {selectedMedia?.type === "video" && (
                <video
                  src={assetUrl(selectedMedia.url)}
                  controls
                  className="max-h-full"
                />
              )}

              {!selectedMedia && (
                <div className="text-gray-400">No media available</div>
              )}
            </div>

            <div className="flex gap-3 overflow-x-auto">
              {machine.images?.map((img, index) => (
                <img
                  key={index}
                  src={assetUrl(img)}
                  alt=""
                  onClick={() =>
                    setSelectedMedia({ type: "image", url: img })
                  }
                  className="w-20 h-20 object-cover rounded cursor-pointer border hover:scale-105 transition"
                />
              ))}

              {machine.videos?.map((vid, index) => (
                <div
                  key={index}
                  onClick={() =>
                    setSelectedMedia({ type: "video", url: vid })
                  }
                  className="w-20 h-20 bg-black text-white flex items-center justify-center rounded cursor-pointer hover:scale-105 transition"
                >
                  ▶
                </div>
              ))}
            </div>
          </div>

          {/* DETAILS + BOOKING */}
          <div>
            <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
              {machine.name}
              {machine.averageRating !== undefined && (
                <span className="text-lg flex items-center gap-1 font-semibold text-gray-700 bg-gray-100 px-3 py-1 rounded-full">
                  <Star size={18} className="text-yellow-500 fill-current" />
                  {machine.averageRating > 0 ? machine.averageRating.toFixed(1) : "New"}
                  <span className="text-sm font-normal text-gray-400 ml-1">
                    ({machine.reviewCount})
                  </span>
                </span>
              )}
            </h1>

            <p className="text-gray-600 mb-4">
              {machine.description}
            </p>

            <p className="text-lg mb-2">
              <strong>Price:</strong> ₹{machine.pricePerDay}/day
            </p>

            <p className="mb-6">
              <strong>Location:</strong> {machine.location}
            </p>

            <hr className="my-6" />

            <h2 className="text-xl font-semibold mb-4">
              Request Booking
            </h2>

            <form onSubmit={handleBookingSubmit} className="space-y-4">

              <input
                type="number"
                name="quantity"
                min="1"
                value={booking.quantity}
                onChange={handleBookingChange}
                className="w-full border rounded-lg p-3"
                required
              />

              <input
                type="date"
                name="startDate"
                value={booking.startDate}
                onChange={handleBookingChange}
                className="w-full border rounded-lg p-3"
                required
              />

              <input
                type="date"
                name="endDate"
                value={booking.endDate}
                onChange={handleBookingChange}
                className="w-full border rounded-lg p-3"
                required
              />

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="operatorRequired"
                  checked={booking.operatorRequired}
                  onChange={handleBookingChange}
                />
                Require Operator
              </label>

              <button
                disabled={submitting}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg transition disabled:opacity-50"
              >
                {submitting ? "Submitting..." : "Submit Booking"}
              </button>

            </form>
          </div>
        </div>

        {/* REVIEWS SECTION */}
        <hr className="my-10" />
        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-6">Reviews</h2>

          {/* Add Review Form for Farmer */}
          {user?.role === "FARMER" && (
            <div className="bg-gray-50 border rounded-xl p-6 mb-8 max-w-2xl">
              <h3 className="font-semibold text-lg mb-4">Write a Review</h3>
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={24}
                        onClick={() => setRating(star)}
                        className={`cursor-pointer transition ${rating >= star ? 'text-yellow-500 fill-current' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Comment</label>
                  <textarea
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
                    rows="3"
                    placeholder="Describe your experience with this machine..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={submittingReview}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition disabled:opacity-50"
                >
                  {submittingReview ? "Submitting..." : "Submit Review"}
                </button>
              </form>
            </div>
          )}

          {/* Review List */}
          <div className="space-y-6">
            {reviews.length === 0 ? (
              <p className="text-gray-500 italic">No reviews yet for this machine.</p>
            ) : (
              reviews.map((review) => (
                <div key={review.id} className="border-b pb-6 max-w-2xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-lg">{review.farmerName}</span>
                    <span className="text-sm text-gray-500">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex text-yellow-500 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className={i < review.rating ? "fill-current" : "text-gray-300"} />
                    ))}
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </>
  );
}

export default MachineDetails;
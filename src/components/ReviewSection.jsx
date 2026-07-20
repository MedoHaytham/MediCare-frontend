import ReviewCard from "./ReviewCard";
import { FaStar } from "react-icons/fa";

const ReviewSection = () => {
  const reviews = [
    {
      id: 1,
      name: "Ahmed Khan",
      rating: 5,
      date: "2 days ago",
      comment:
        "Very effective medicine. Fast delivery and excellent packaging."
    },
    {
      id: 2,
      name: "Sarah Ali",
      rating: 5,
      date: "1 week ago",
      comment:
        "Helped reduce my fever within hours. Highly recommended."
    },
    {
      id: 3,
      name: "John Smith",
      rating: 4,
      date: "3 weeks ago",
      comment:
        "Good quality product. Will definitely order again."
    }
  ];

  return (
    <section className="mt-20">

      {/* Heading */}

      <div className="flex justify-between items-center mb-8">

        <div>

          <h2 className="text-3xl font-bold text-slate-800">
            Customer Reviews
          </h2>

          <p className="text-gray-500 mt-2">
            See what our customers say about this medicine.
          </p>

        </div>

        <div className="hidden md:flex items-center gap-2 bg-yellow-50 px-5 py-3 rounded-xl">

          <FaStar className="text-yellow-500" />

          <span className="font-semibold">
            4.9 / 5
          </span>

        </div>

      </div>

      {/* Reviews */}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {reviews.map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
          />
        ))}

      </div>

    </section>
  );
};

export default ReviewSection;
import { FaStar, FaCheckCircle } from "react-icons/fa";
import { FiUser } from "react-icons/fi";

const ReviewCard = ({ review }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition duration-300">

      {/* Header */}

      <div className="flex justify-between items-start">

        <div className="flex gap-4">

          <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center">

            <FiUser className="text-teal-600 text-xl" />

          </div>

          <div>

            <h3 className="font-bold text-slate-800">
              {review.name}
            </h3>

            <p className="text-sm text-gray-500">
              {review.date}
            </p>

          </div>

        </div>

        <div className="flex gap-1 text-yellow-500">

          {[...Array(review.rating)].map((_, index) => (
            <FaStar key={index} size={14} />
          ))}

        </div>

      </div>

      {/* Review */}

      <p className="mt-6 text-gray-600 leading-7">
        {review.comment}
      </p>

      {/* Footer */}

      <div className="flex items-center gap-2 mt-6 text-green-600 text-sm font-medium">

        <FaCheckCircle />

        Verified Purchase

      </div>

    </div>
  );
};

export default ReviewCard;
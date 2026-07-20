import { FaShoppingCart } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const MedicineCard = ({ medicine }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition duration-300">

      {/* Image */}
      <div className="relative">

        <img
          src={medicine.image}
          alt={medicine.name}
          className="w-full h-44 object-cover"
        />

        <span
          className={`absolute top-3 left-3 text-white text-[10px] px-2 py-1 rounded font-semibold
          ${
            medicine.badge === "Best Seller"
              ? "bg-green-600"
              : "bg-pink-500"
          }`}
        >
          {medicine.badge || "Rx Required"}
        </span>

      </div>

      {/* Content */}

      <div className="p-4">

        <p className="text-xs text-teal-600 font-semibold">
          {medicine.category}
        </p>

        <h2 className="text-xl font-bold text-slate-800 mt-1 leading-6">
          {medicine.name}
        </h2>

        <p className="text-gray-500 text-sm mt-2 line-clamp-2">
          {medicine.description}
        </p>

        <div className="flex items-end justify-between mt-5">

          <div>

            <p className="text-2xl font-bold text-slate-900">
              ${medicine.price}
            </p>

            <p className="text-sm text-gray-400 line-through">
              ${(medicine.price + 8).toFixed(2)}
            </p>

          </div>

          <button
            onClick={() => addToCart(medicine)}
            className="flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
          >
            <FaShoppingCart size={13} />
            Add
          </button>

        </div>

        <Link
          to={`/medicine/${medicine.id}`}
          className="block text-center mt-4 text-sm text-teal-600 hover:underline"
        >
          View Details
        </Link>

      </div>

    </div>
  );
};

export default MedicineCard;
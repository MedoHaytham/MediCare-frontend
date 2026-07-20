import { FaMinus, FaPlus, FaTrash } from "react-icons/fa";

const CartItem = ({
  item,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 flex gap-5 items-center hover:shadow-md transition">

      {/* Image */}

      <img
        src={item.image}
        alt={item.name}
        className="w-24 h-24 rounded-xl object-cover"
      />

      {/* Info */}

      <div className="flex-1">

        <h2 className="text-xl font-bold text-slate-800">
          {item.name}
        </h2>

        <p className="text-gray-500 text-sm mt-1">
          {item.company}
        </p>

        <div className="flex items-center gap-3 mt-4">

          <button
            onClick={() => decreaseQuantity(item.id)}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
          >
            <FaMinus size={12} />
          </button>

          <span className="font-bold">
            {item.quantity}
          </span>

          <button
            onClick={() => increaseQuantity(item.id)}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
          >
            <FaPlus size={12} />
          </button>

          <button
            onClick={() => removeFromCart(item.id)}
            className="ml-5 text-red-500 hover:text-red-700 flex items-center gap-2 text-sm"
          >
            <FaTrash />

            Remove
          </button>

        </div>

      </div>

      {/* Price */}

      <h3 className="text-2xl font-bold text-teal-600">
        ${(item.price * item.quantity).toFixed(2)}
      </h3>

    </div>
  );
};

export default CartItem;
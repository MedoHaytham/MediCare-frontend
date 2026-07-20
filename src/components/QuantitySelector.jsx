import { useState } from "react";
import { FiMinus, FiPlus } from "react-icons/fi";

const QuantitySelector = () => {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="space-y-4">

      <h3 className="text-lg font-semibold text-slate-800">
        Quantity
      </h3>

      <div className="flex items-center gap-5">

        <button
          onClick={() =>
            quantity > 1 && setQuantity(quantity - 1)
          }
          className="w-12 h-12 flex items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-100 transition"
        >
          <FiMinus />
        </button>

        <span className="text-2xl font-bold w-8 text-center">
          {quantity}
        </span>

        <button
          onClick={() => setQuantity(quantity + 1)}
          className="w-12 h-12 flex items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-100 transition"
        >
          <FiPlus />
        </button>

      </div>

      <p className="text-sm text-green-600 font-medium">
        ✓ Available in Stock
      </p>

    </div>
  );
};

export default QuantitySelector;
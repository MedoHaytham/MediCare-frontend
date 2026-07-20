import { Link } from "react-router-dom";
import { FaShieldAlt, FaTruck } from "react-icons/fa";

const OrderSummary = ({ totalPrice }) => {
  const pharmacyTax = 5.2;
  const homeCollection = 15;
  const delivery = 0;

  const grandTotal =
    totalPrice +
    pharmacyTax +
    homeCollection +
    delivery;

  return (
    <div className="bg-white rounded-2xl border-t-4 border-teal-600 shadow-lg p-6 sticky top-24">

      <h2 className="text-2xl font-bold mb-6">
        Order Summary
      </h2>

      <div className="space-y-4">

        <div className="flex justify-between">
          <span className="text-gray-500">
            Subtotal
          </span>

          <span>
            ${totalPrice.toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">
            Pharmacy Tax
          </span>

          <span>
            ${pharmacyTax.toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">
            Home Collection Fee
          </span>

          <span>
            ${homeCollection.toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">
            Delivery Charges
          </span>

          <span className="text-green-600 font-semibold">
            FREE
          </span>
        </div>

      </div>

      <hr className="my-6" />

      <div className="flex justify-between items-center">

        <div>
          <p className="text-gray-500 text-sm">
            Total Amount
          </p>

          <h2 className="text-3xl font-bold">
            ${grandTotal.toFixed(2)}
          </h2>
        </div>

        <span className="bg-red-100 text-red-600 text-xs px-3 py-1 rounded-full">
          SAVE $12
        </span>

      </div>

      {/* Promo */}

      <div className="mt-8">

        <label className="text-sm font-semibold">
          PROMO CODE
        </label>

        <div className="flex mt-3">

          <input
            type="text"
            placeholder="Enter code"
            className="flex-1 border rounded-l-lg px-4 py-3 outline-none"
          />

          <button className="bg-teal-600 hover:bg-teal-700 text-white px-5 rounded-r-lg">
            Apply
          </button>

        </div>

      </div>

      {/* Checkout */}

      <Link
        to="/checkout"
        className="block mt-8 text-center bg-pink-500 hover:bg-pink-600 text-white font-semibold py-4 rounded-xl transition"
      >
        Proceed to Checkout →
      </Link>

      {/* Features */}

      <div className="mt-8 space-y-3 text-sm text-gray-500">

        <div className="flex items-center gap-2">
          <FaShieldAlt className="text-teal-600" />
          Secure 256-bit SSL Payment
        </div>

        <div className="flex items-center gap-2">
          <FaTruck className="text-teal-600" />
          Standard delivery in 24–48 hours
        </div>

      </div>

    </div>
  );
};

export default OrderSummary;
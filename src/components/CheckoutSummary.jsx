import { FaShieldAlt, FaTruck } from "react-icons/fa";

const CheckoutSummary = ({ totalPrice }) => {
  const pharmacyTax = 5.2;
  const deliveryFee = 0;
  const serviceFee = 15;

  const grandTotal =
    totalPrice +
    pharmacyTax +
    serviceFee +
    deliveryFee;

  return (
    <div className="bg-white rounded-2xl border-t-4 border-teal-600 shadow-lg p-8 sticky top-24">

      <h2 className="text-2xl font-bold text-slate-800 mb-8">
        Order Summary
      </h2>

      <div className="space-y-5">

        <div className="flex justify-between">
          <span className="text-gray-500">
            Subtotal
          </span>

          <span className="font-semibold">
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
            Service Fee
          </span>

          <span>
            ${serviceFee.toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">
            Delivery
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
            Grand Total
          </p>

          <h2 className="text-3xl font-bold text-slate-800">
            ${grandTotal.toFixed(2)}
          </h2>

        </div>

        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
          Saved $12
        </span>

      </div>

      {/* Delivery */}

      <div className="mt-8 bg-slate-50 rounded-xl p-4">

        <div className="flex items-center gap-3">

          <FaTruck className="text-teal-600" />

          <div>

            <h3 className="font-semibold">
              Estimated Delivery
            </h3>

            <p className="text-sm text-gray-500">
              Within 24–48 Hours
            </p>

          </div>

        </div>

      </div>

      {/* Secure */}

      <div className="mt-4 bg-slate-50 rounded-xl p-4">

        <div className="flex items-center gap-3">

          <FaShieldAlt className="text-teal-600" />

          <div>

            <h3 className="font-semibold">
              Secure Payment
            </h3>

            <p className="text-sm text-gray-500">
              SSL Encrypted Checkout
            </p>

          </div>

        </div>

      </div>

      <button
        className="w-full mt-8 bg-teal-600 hover:bg-teal-700 text-white py-4 rounded-xl font-semibold transition"
      >
        Place Order
      </button>

    </div>
  );
};

export default CheckoutSummary;
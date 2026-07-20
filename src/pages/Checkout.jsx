import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import BillingForm from "../components/BillingForm";
import PaymentMethod from "../components/PaymentMethod";
import CheckoutSummary from "../components/CheckoutSummary";

import { useCart } from "../context/CartContext";

const Checkout = () => {
  const { totalPrice } = useCart();

  return (
    <>
    

      <section className="bg-slate-50 min-h-screen py-12">

        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}

          <div className="mb-10">

            <h1 className="text-4xl font-bold text-slate-800">
              Checkout
            </h1>

            <p className="text-gray-500 mt-2">
              Complete your order securely and have your medicines delivered to your doorstep.
            </p>

          </div>

          <div className="grid lg:grid-cols-3 gap-10">

            {/* Left Side */}

            <div className="lg:col-span-2">

              <BillingForm />

              <PaymentMethod />

            </div>

            {/* Right Side */}

            <div>

              <CheckoutSummary
                totalPrice={totalPrice}
              />

            </div>

          </div>

        </div>

      </section>

    

    </>
  );
};

export default Checkout;
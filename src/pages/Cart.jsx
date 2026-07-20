import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FrequentlyBought from "../components/FrequentlyBought";

import CartItem from "../components/CartItem";
import OrderSummary from "../components/OrderSummary";
import NeedHelpCard from "../components/NeedHelpCard";

import { useCart } from "../context/CartContext";

const Cart = () => {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    totalPrice,
  } = useCart();

  return (
    <>
      

      <section className="bg-slate-50 min-h-screen py-12">

        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}

          <div className="mb-10">

            <h1 className="text-4xl font-bold text-slate-800">
              Shopping Cart
            </h1>

            <p className="text-gray-500 mt-2">
              Review your medicines before checkout.
            </p>

          </div>

          {cart.length === 0 ? (

            <div className="bg-white rounded-3xl shadow-md p-16 text-center">

              <h2 className="text-3xl font-bold">
                Your Cart is Empty
              </h2>

              <p className="text-gray-500 mt-4">
                Browse medicines and add products to your cart.
              </p>

              <Link
                to="/"
                className="inline-block mt-8 bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-xl transition"
              >
                Browse Medicines
              </Link>
              <FrequentlyBought />

            </div>

          ) : (

            <div className="grid lg:grid-cols-3 gap-10">

              {/* Left */}

              <div className="lg:col-span-2 space-y-6">

                {cart.map((item) => (

                  <CartItem
                    key={item.id}
                    item={item}
                    increaseQuantity={increaseQuantity}
                    decreaseQuantity={decreaseQuantity}
                    removeFromCart={removeFromCart}
                  />

                ))}

              </div>

              {/* Right */}

              <div className="space-y-6">

                <OrderSummary totalPrice={totalPrice} />

                <NeedHelpCard />

              </div>

            </div>

          )}

        </div>

      </section>

      
    </>
  );
};

export default Cart;
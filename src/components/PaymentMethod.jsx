import { useState } from "react";
import {
  FaMoneyBillWave,
  FaCreditCard,
  FaMobileAlt,
} from "react-icons/fa";

const PaymentMethod = () => {
  const [payment, setPayment] = useState("cod");

  const methods = [
    {
      id: "cod",
      title: "Cash on Delivery",
      icon: <FaMoneyBillWave className="text-2xl text-green-600" />,
      description: "Pay when your order arrives.",
    },
    {
      id: "card",
      title: "Credit / Debit Card",
      icon: <FaCreditCard className="text-2xl text-blue-600" />,
      description: "Visa, MasterCard & other cards.",
    },
    {
      id: "jazzcash",
      title: "JazzCash",
      icon: <FaMobileAlt className="text-2xl text-red-500" />,
      description: "Fast & secure mobile payment.",
    },
    {
      id: "easypaisa",
      title: "EasyPaisa",
      icon: <FaMobileAlt className="text-2xl text-emerald-600" />,
      description: "Pay using your EasyPaisa wallet.",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mt-8">

      <h2 className="text-2xl font-bold text-slate-800 mb-8">
        Payment Method
      </h2>

      <div className="grid md:grid-cols-2 gap-5">

        {methods.map((method) => (

          <label
            key={method.id}
            className={`cursor-pointer rounded-2xl border-2 p-5 transition ${
              payment === method.id
                ? "border-teal-600 bg-teal-50"
                : "border-gray-200 hover:border-teal-400"
            }`}
          >

            <input
              type="radio"
              name="payment"
              value={method.id}
              checked={payment === method.id}
              onChange={() => setPayment(method.id)}
              className="hidden"
            />

            <div className="flex gap-4">

              {method.icon}

              <div>

                <h3 className="font-bold text-slate-800">
                  {method.title}
                </h3>

                <p className="text-gray-500 text-sm mt-1">
                  {method.description}
                </p>

              </div>

            </div>

          </label>

        ))}

      </div>

    </div>
  );
};

export default PaymentMethod;
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const BillingForm = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">

      <h2 className="text-2xl font-bold text-slate-800 mb-8">
        Billing Information
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        <div>
          <label className="block mb-2 font-medium">
            Full Name
          </label>

          <div className="relative">

            <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              placeholder="John Doe"
              className="w-full border rounded-xl py-3 pl-11 pr-4 focus:ring-2 focus:ring-teal-500 outline-none"
            />

          </div>
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Email
          </label>

          <div className="relative">

            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="email"
              placeholder="john@email.com"
              className="w-full border rounded-xl py-3 pl-11 pr-4 focus:ring-2 focus:ring-teal-500 outline-none"
            />

          </div>
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Phone
          </label>

          <div className="relative">

            <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              placeholder="+92 300 1234567"
              className="w-full border rounded-xl py-3 pl-11 pr-4 focus:ring-2 focus:ring-teal-500 outline-none"
            />

          </div>
        </div>

        <div>
          <label className="block mb-2 font-medium">
            City
          </label>

          <input
            type="text"
            placeholder="Islamabad"
            className="w-full border rounded-xl py-3 px-4 focus:ring-2 focus:ring-teal-500 outline-none"
          />
        </div>

      </div>

      <div className="mt-6">

        <label className="block mb-2 font-medium">
          Address
        </label>

        <div className="relative">

          <FaMapMarkerAlt className="absolute left-4 top-5 text-gray-400" />

          <textarea
            rows="4"
            placeholder="Street Address..."
            className="w-full border rounded-xl pl-11 pr-4 py-3 resize-none focus:ring-2 focus:ring-teal-500 outline-none"
          />

        </div>

      </div>

    </div>
  );
};

export default BillingForm;
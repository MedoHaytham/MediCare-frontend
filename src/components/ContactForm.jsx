import { FiSend } from "react-icons/fi";

const ContactForm = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-8">

      <h2 className="text-3xl font-bold text-slate-800">
        Send us a Message
      </h2>

      <p className="text-gray-500 mt-2 mb-8">
        Fill out the form below and our medical coordinators will get back to
        you within 24 hours.
      </p>

      <form className="space-y-6">

        {/* Name & Email */}

        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <label className="block mb-2 font-medium">
              Full Name
            </label>

            <input
              type="text"
              placeholder="John Doe"
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Email Address
            </label>

            <input
              type="email"
              placeholder="john@example.com"
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

        </div>

        {/* Subject */}

        <div>

          <label className="block mb-2 font-medium">
            Subject
          </label>

          <select
            className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option>Appointment Inquiry</option>
            <option>Insurance</option>
            <option>Emergency</option>
            <option>General Question</option>
          </select>

        </div>

        {/* Message */}

        <div>

          <label className="block mb-2 font-medium">
            Your Message
          </label>

          <textarea
            rows="6"
            placeholder="How can we help you today?"
            className="w-full border rounded-xl px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-teal-500"
          />

        </div>

        {/* Checkbox */}

        <label className="flex items-center gap-3 text-gray-600">

          <input
            type="checkbox"
            className="w-4 h-4 accent-teal-600"
          />

          I agree to the Privacy Policy and data processing.

        </label>

        {/* Button */}

        <button
          type="submit"
          className="w-full bg-teal-600 hover:bg-teal-700 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02]"
        >
          <FiSend size={18} />
          Send Message
        </button>

      </form>

    </div>
  );
};

export default ContactForm;
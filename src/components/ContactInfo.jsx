import {
  FiMapPin,
  FiMail,
  FiClock,
} from "react-icons/fi";

const ContactInfo = () => {
  return (
    <div className="space-y-6">

      {/* Headquarters */}

      <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition">

        <div className="flex items-start gap-4">

          <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center">
            <FiMapPin className="text-teal-600" size={22} />
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase text-gray-500">
              Our Headquarters
            </h3>

            <p className="mt-2 text-gray-700">
              123 Health Avenue
              <br />
              Medical District
              <br />
              Rochester, NY 14620
            </p>
          </div>

        </div>

      </div>

      {/* Email */}

      <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition">

        <div className="flex items-start gap-4">

          <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center">
            <FiMail className="text-teal-600" size={22} />
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase text-gray-500">
              Email Us
            </h3>

            <p className="mt-2 text-gray-700">
              support@medicare.com
            </p>

            <p className="text-gray-700">
              info@medicare.com
            </p>

          </div>

        </div>

      </div>

      {/* Office Hours */}

      <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition">

        <div className="flex items-start gap-4">

          <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center">
            <FiClock className="text-teal-600" size={22} />
          </div>

          <div>

            <h3 className="text-sm font-semibold uppercase text-gray-500">
              Office Hours
            </h3>

            <div className="mt-3 space-y-1 text-gray-700">

              <div className="flex justify-between gap-8">
                <span>Mon - Fri</span>
                <span>8:00 AM - 8:00 PM</span>
              </div>

              <div className="flex justify-between gap-8">
                <span>Saturday</span>
                <span>9:00 AM - 4:00 PM</span>
              </div>

              <div className="flex justify-between gap-8">
                <span>Sunday</span>
                <span>Closed</span>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ContactInfo;
import { FaPhoneAlt, FaLocationArrow } from "react-icons/fa";

const EmergencyHero = () => {
  return (
    <section className="bg-white rounded-3xl shadow-lg p-10 mb-14">

      <div className="grid lg:grid-cols-2 gap-10 items-center">

        {/* Left */}

        <div>

          <span className="inline-block bg-red-100 text-red-600 text-xs font-semibold px-4 py-2 rounded-full">
            🚨 CRITICAL ASSISTANCE REQUIRED
          </span>

          <h1 className="text-5xl font-bold text-slate-800 mt-6 leading-tight">
            Instant Access to
            <span className="block text-red-600">
              Emergency Care.
            </span>
          </h1>

          <p className="text-gray-600 mt-6 leading-8">
            In a life-threatening situation every second counts.
            Connect instantly with ambulance services, hospitals,
            blood banks and emergency support.
          </p>

          <div className="flex flex-wrap gap-5 mt-10">

            <a
              href="tel:911"
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl flex items-center gap-3 font-semibold transition"
            >
              <FaPhoneAlt />
              Call 911 Now
            </a>

            <button
              className="border-2 border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white px-8 py-4 rounded-xl flex items-center gap-3 font-semibold transition"
            >
              <FaLocationArrow />
              Find Nearest ER
            </button>

          </div>

        </div>

        {/* Right */}

        <div>

          <div className="relative rounded-3xl overflow-hidden shadow-xl">

            <img
              src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1200"
              alt="Emergency Room"
              className="w-full h-[380px] object-cover"
            />

            <div className="absolute bottom-5 left-5 bg-black/70 text-white px-5 py-3 rounded-xl backdrop-blur-sm">

              <p className="text-sm text-gray-300">
                Average Response Time
              </p>

              <h2 className="text-3xl font-bold">
                Under 8 Minutes
              </h2>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default EmergencyHero;
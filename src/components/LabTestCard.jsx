import { FaClock, FaHome, FaArrowRight } from "react-icons/fa";

const LabTestCard = ({ test }) => {
  return (
    <div className="bg-white rounded-3xl shadow-md border border-gray-100 overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

      {/* Image */}

      <div className="relative">

        <img
          src={test.image}
          alt={test.name}
          className="w-full h-52 object-cover"
        />

        <span className="absolute top-4 left-4 bg-teal-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
          {test.category}
        </span>

      </div>

      {/* Content */}

      <div className="p-6">

        <h2 className="text-2xl font-bold text-slate-800">
          {test.name}
        </h2>

        <p className="text-gray-500 mt-3 leading-7">
          {test.description}
        </p>

        {/* Features */}

        <div className="flex flex-wrap gap-4 mt-5 text-sm text-gray-600">

          <div className="flex items-center gap-2">

            <FaClock className="text-teal-600" />

            {test.duration}

          </div>

          <div className="flex items-center gap-2">

            <FaHome className="text-teal-600" />

            {test.pickup}

          </div>

        </div>

        {/* Bottom */}

        <div className="flex justify-between items-center mt-8">

          <div>

            <p className="text-gray-500 text-sm">
              Starting From
            </p>

            <h3 className="text-3xl font-bold text-teal-600">
              ${test.price}
            </h3>

          </div>

          <button className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-3 rounded-xl flex items-center gap-2 transition">

            Book Test

            <FaArrowRight />

          </button>

        </div>

      </div>

    </div>
  );
};

export default LabTestCard;
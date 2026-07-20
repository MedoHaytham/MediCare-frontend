import { FaHeadset } from "react-icons/fa";

const NeedHelpCard = () => {
  return (
    <div className="mt-6 bg-teal-100 rounded-2xl p-6 border border-teal-200">

      <div className="flex gap-4">

        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">

          <FaHeadset className="text-teal-600 text-xl" />

        </div>

        <div>

          <h3 className="font-bold text-slate-800">
            Need Assistance?
          </h3>

          <p className="text-gray-600 text-sm mt-2 leading-6">
            Our pharmacists are available 24/7 for
            consultation and medicine guidance.
          </p>

          <button className="mt-4 text-teal-700 font-semibold hover:underline">
            Chat with us →
          </button>

        </div>

      </div>

    </div>
  );
};

export default NeedHelpCard;
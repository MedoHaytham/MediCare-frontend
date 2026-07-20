import { FiShield, FiTruck } from "react-icons/fi";

const MedicineHero = () => {
  return (
    <section className="bg-[#EEF4FF] border-b">
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="flex flex-col lg:flex-row justify-between items-center">

          <div>

            <h1 className="text-5xl font-bold text-slate-900">
              Pharmacy & Wellness
            </h1>

            <p className="text-gray-600 mt-5 max-w-2xl leading-8">
              Find prescribed medicines, health supplements,
              and personal care products delivered safely
              to your doorstep within 24 hours.
            </p>

          </div>

          <div className="flex gap-4 mt-8 lg:mt-0">

            <div className="bg-green-50 text-green-700 px-4 py-2 rounded-full flex items-center gap-2 text-sm">

              <FiShield />

              100% Genuine

            </div>

            <div className="bg-green-50 text-green-700 px-4 py-2 rounded-full flex items-center gap-2 text-sm">

              <FiTruck />

              Fast Delivery

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default MedicineHero;
import medicines from "../data/medicines";
import MedicineCard from "./MedicineCard";

const RelatedMedicines = () => {
  return (
    <section className="mt-20 mb-20">

      {/* Heading */}

      <div className="flex justify-between items-center mb-8">

        <div>

          <h2 className="text-3xl font-bold text-slate-800">
            Related Medicines
          </h2>

          <p className="text-gray-500 mt-2">
            You may also like these products.
          </p>

        </div>

      </div>

      {/* Cards */}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {medicines.slice(0, 3).map((medicine) => (

          <MedicineCard
            key={medicine.id}
            medicine={medicine}
          />

        ))}

      </div>

    </section>
  );
};

export default RelatedMedicines;
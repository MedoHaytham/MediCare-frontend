import medicines from "../data/medicines";
import MedicineCard from "./MedicineCard";

const FrequentlyBought = () => {
  return (
    <section className="mt-16">

      <div className="flex justify-between items-center mb-8">

        <div>

          <h2 className="text-3xl font-bold text-slate-800">
            Frequently Bought Together
          </h2>

          <p className="text-gray-500 mt-2">
            Customers also purchased these healthcare products.
          </p>

        </div>

      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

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

export default FrequentlyBought;
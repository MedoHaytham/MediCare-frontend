import MedicineHero from "../components/MedicineHero";
import SearchBar from "../components/SearchBar";
import MedicineSidebar from "../components/MedicineSidebar";
import MedicineCard from "../components/MedicineCard";
import { useMemo, useState } from "react";
import medicines from "../data/medicines";

const Medicines = () => {
  const [sortBy, setSortBy] = useState("default");
  const [selectedCategory, setSelectedCategory] =
    useState("All Medicines");

  const filteredMedicines = useMemo(() => {
    const filtered = medicines.filter((medicine) => {
      return selectedCategory === "All Medicines"
        ? true
        : medicine.category === selectedCategory;
    });

    switch (sortBy) {
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;

      case "priceLow":
        filtered.sort((a, b) => a.price - b.price);
        break;

      case "priceHigh":
        filtered.sort((a, b) => b.price - a.price);
        break;

      default:
        break;
    }

    return filtered;
  }, [selectedCategory, sortBy]);

  return (
    <>
      <MedicineHero />

      <div className="max-w-7xl mx-auto px-6 py-14">

        <SearchBar
          filteredCount={filteredMedicines.length}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        <div className="grid lg:grid-cols-4 gap-8 mt-10">

          <MedicineSidebar
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />

          <div className="lg:col-span-3">

            {filteredMedicines.length === 0 ? (
              <div className="text-center py-20">
                <h2 className="text-3xl font-bold">
                  No Medicine Found
                </h2>

                <p className="text-gray-500 mt-4">
                  Try another category.
                </p>
              </div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

                  {filteredMedicines.map((medicine) => (
                    <MedicineCard
                      key={medicine.id}
                      medicine={medicine}
                    />
                  ))}

                </div>

                <div className="flex justify-center mt-12 gap-2">

                  <button className="w-10 h-10 rounded-lg bg-teal-600 text-white">
                    1
                  </button>

                  <button className="w-10 h-10 rounded-lg border hover:bg-gray-100">
                    2
                  </button>

                  <button className="w-10 h-10 rounded-lg border hover:bg-gray-100">
                    3
                  </button>

                  <button className="px-4 rounded-lg border hover:bg-gray-100">
                    Next →
                  </button>

                </div>
              </>
            )}

          </div>
        </div>
      </div>
    </>
  );
};

export default Medicines;
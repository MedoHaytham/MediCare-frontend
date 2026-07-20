import { useMemo, useState } from "react";

import LabHero from "../components/LabHero";
import LabSearchBar from "../components/LabSearchBar";
import LabSidebar from "../components/LabSideBar";
import LabTestCard from "../components/LabTestCard";

import labTests from "../data/labTests";

const LabTests = () => {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [selectedCategory, setSelectedCategory] = useState("");

  const filteredTests = useMemo(() => {
    let filtered = labTests.filter((test) => {
      const matchesSearch = test.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === ""
          ? true
          : test.category === selectedCategory;

      return matchesSearch && matchesCategory;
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
  }, [search, sortBy, selectedCategory]);

  return (
    <>
      <LabHero />

      <div className="max-w-7xl mx-auto px-6 py-14">

        <LabSearchBar
          search={search}
          setSearch={setSearch}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        <div className="grid lg:grid-cols-4 gap-8 mt-10">

          {/* Sidebar */}

          <div>

            <LabSidebar
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
            />

          </div>

          {/* Cards */}

          <div className="lg:col-span-3">

            {filteredTests.length === 0 ? (

              <div className="bg-white rounded-3xl shadow p-16 text-center">

                <h2 className="text-3xl font-bold">
                  No Tests Found
                </h2>

                <p className="text-gray-500 mt-3">
                  Try another search or category.
                </p>

              </div>

            ) : (

              <>
                <div className="grid md:grid-cols-2 xl:grid-cols-2 gap-8">

                  {filteredTests.map((test) => (

                    <LabTestCard
                      key={test.id}
                      test={test}
                    />

                  ))}

                </div>

                {/* Show More */}

                <div className="flex justify-center mt-12">

                  <button className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-xl font-semibold transition">
                    Show More Tests
                  </button>

                </div>

              </>

            )}

          </div>

        </div>

        {/* Home Collection */}

        <section className="mt-24 bg-gradient-to-r from-teal-600 to-cyan-600 rounded-3xl p-12 text-white">

          <div className="grid lg:grid-cols-2 gap-10 items-center">

            <div>

              <h2 className="text-4xl font-bold">
                Home Sample Collection
              </h2>

              <p className="mt-6 text-lg text-teal-100 leading-8">
                Can't visit the laboratory? Our trained professionals
                will collect your samples from home safely and deliver
                reports online within 24–48 hours.
              </p>

              <button className="mt-8 bg-white text-teal-700 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition">
                Schedule Pickup
              </button>

            </div>

            <div className="bg-white/10 backdrop-blur rounded-2xl p-8">

              <div className="grid grid-cols-2 gap-6">

                <div>
                  <h3 className="text-4xl font-bold">
                    500+
                  </h3>
                  <p className="mt-2">
                    Certified Tests
                  </p>
                </div>

                <div>
                  <h3 className="text-4xl font-bold">
                    24 Hrs
                  </h3>
                  <p className="mt-2">
                    Fast Reports
                  </p>
                </div>

                <div>
                  <h3 className="text-4xl font-bold">
                    100%
                  </h3>
                  <p className="mt-2">
                    Safe Collection
                  </p>
                </div>

                <div>
                  <h3 className="text-4xl font-bold">
                    50K+
                  </h3>
                  <p className="mt-2">
                    Happy Patients
                  </p>
                </div>

              </div>

            </div>

          </div>

        </section>

      </div>
    </>
  );
};

export default LabTests;
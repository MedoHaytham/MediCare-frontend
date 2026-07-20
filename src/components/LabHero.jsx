import { FaFlask, FaHome } from "react-icons/fa";

const LabHero = () => {
  return (
    <section className="bg-gradient-to-r from-slate-50 to-cyan-50 border-b">

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="flex flex-col lg:flex-row justify-between items-center gap-10">

          {/* Left */}

          <div>

            <h1 className="text-5xl font-bold text-slate-800">
              Diagnostic Lab Tests
            </h1>

            <p className="text-gray-500 mt-5 max-w-2xl leading-8">
              Book certified diagnostic tests from the comfort of your
              home. Trusted reports from NABL accredited laboratories
              with fast and secure home sample collection.
            </p>

            {/* Quick Filters */}

            <div className="flex flex-wrap gap-3 mt-8">

              {[
                "All Tests",
                "Popular",
                "Blood Test",
                "Radiology",
                "Full Body Checkup",
                "Diabetes",
              ].map((item) => (

                <button
                  key={item}
                  className={`px-5 py-2 rounded-full text-sm transition ${
                    item === "All Tests"
                      ? "bg-teal-600 text-white"
                      : "bg-white border hover:bg-teal-50"
                  }`}
                >
                  {item}
                </button>

              ))}

            </div>

          </div>

          {/* Right */}

          <div className="bg-green-50 border rounded-2xl px-8 py-6 shadow-sm">

            <div className="flex items-center gap-4">

              <FaHome className="text-4xl text-teal-600" />

              <div>

                <p className="text-xs uppercase text-gray-500">
                  Service Available
                </p>

                <h2 className="font-bold text-lg">
                  Home Collection
                </h2>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default LabHero;
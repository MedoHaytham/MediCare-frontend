import {
  FaMicroscope,
  FaXRay,
  FaHeartbeat,
  FaBrain,
  FaStethoscope,
} from "react-icons/fa";

const categories = [
  {
    name: "Clinical Pathology",
    icon: <FaMicroscope />,
  },
  {
    name: "Radiology & Imaging",
    icon: <FaXRay />,
  },
  {
    name: "Cardiology",
    icon: <FaHeartbeat />,
  },
  {
    name: "Neurology",
    icon: <FaBrain />,
  },
  {
    name: "Gastroenterology",
    icon: <FaStethoscope />,
  },
];

const LabSidebar = ({
  selectedCategory,
  setSelectedCategory,
}) => {
  return (
    <div className="space-y-6 sticky top-24">

      {/* Categories */}

      <div className="bg-white rounded-2xl shadow border border-gray-100 p-6">

        <h2 className="text-lg font-bold mb-5 uppercase tracking-wide text-gray-700">
          Categories
        </h2>

        <div className="space-y-3">

          {categories.map((category) => (

            <button
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                selectedCategory === category.name
                  ? "bg-teal-600 text-white"
                  : "hover:bg-teal-50"
              }`}
            >

              <span className="text-lg">
                {category.icon}
              </span>

              <span className="text-sm font-medium">
                {category.name}
              </span>

            </button>

          ))}

        </div>

      </div>

      {/* Promotional Card */}

      <div className="relative rounded-2xl overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900"
          alt="Annual Checkup"
          className="w-full h-72 object-cover"
        />

        <div className="absolute inset-0 bg-black/45 flex flex-col justify-end p-6">

          <h3 className="text-white text-2xl font-bold">
            Annual Checkup
          </h3>

          <p className="text-gray-200 mt-2 text-sm">
            Get up to 40% off on comprehensive family health packages.
          </p>

          <button className="mt-5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl py-3 font-semibold transition">
            Explore Packages
          </button>

        </div>

      </div>

    </div>
  );
};

export default LabSidebar;
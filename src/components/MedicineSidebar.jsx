import {
  FiGrid,
  FiActivity,
  FiHeart,
  FiSmile,
  FiUser,
  FiMessageCircle,
} from "react-icons/fi";

const categories = [
  {
    name: "All Medicines",
    icon: <FiGrid />,
  },
  {
    name: "Prescriptions",
    icon: <FiActivity />,
  },
  {
    name: "Wellness",
    icon: <FiHeart />,
  },
  {
    name: "Personal Care",
    icon: <FiSmile />,
  },
  {
    name: "Baby Care",
    icon: <FiUser />,
  },
];

const MedicineSidebar = ({
  selectedCategory,
  setSelectedCategory,
}) => {
  return (
    <div className="space-y-6 sticky top-24">

      {/* Categories */}

      <div className="bg-white border rounded-xl p-5">

        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">
          Categories
        </h3>

        <div className="space-y-2">

          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() =>
                setSelectedCategory(category.name)
              }
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition
              ${
                selectedCategory === category.name
                  ? "bg-teal-50 border border-teal-300 text-teal-700 font-semibold"
                  : "hover:bg-gray-50 text-gray-600"
              }`}
            >
              {category.icon}

              {category.name}
            </button>
          ))}

        </div>

      </div>

      {/* Price */}

      <div className="bg-white border rounded-xl p-5">

        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">
          Price Range
        </h3>

        <input
          type="range"
          className="w-full accent-teal-600"
        />

        <div className="flex justify-between mt-3 text-sm text-gray-500">
          <span>$0</span>
          <span>$500+</span>
        </div>

      </div>

      {/* Help Card */}

      <div className="bg-blue-50 border rounded-xl p-5">

        <div className="flex items-center gap-2 text-teal-600">

          <FiMessageCircle size={20} />

          <h4 className="font-semibold">
            Need Assistance?
          </h4>

        </div>

        <p className="text-sm text-gray-600 mt-3 leading-6">
          Chat with our pharmacist for expert advice on your medications.
        </p>

        <button className="w-full mt-5 border border-teal-600 text-teal-600 rounded-lg py-2 hover:bg-teal-600 hover:text-white transition">
          Chat Now
        </button>

      </div>

    </div>
  );
};

export default MedicineSidebar;
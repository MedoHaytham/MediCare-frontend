import { FiSearch } from "react-icons/fi";
import { FaFilter } from "react-icons/fa";

const LabSearchBar = ({
  search,
  setSearch,
  sortBy,
  setSortBy,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 mt-8">

      <div className="flex flex-col lg:flex-row gap-4">

        {/* Search */}

        <div className="relative flex-1">

          <FiSearch
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl"
          />

          <input
            type="text"
            placeholder="Search tests..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-5 py-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-teal-500 outline-none"
          />

        </div>

        {/* Sort */}

        <div className="relative">

          <FaFilter
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="pl-11 pr-10 py-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option value="default">Sort By</option>
            <option value="priceLow">Price: Low → High</option>
            <option value="priceHigh">Price: High → Low</option>
            <option value="name">Name (A-Z)</option>
          </select>

        </div>

        {/* Clear */}

        <button
          onClick={() => {
            setSearch("");
            setSortBy("default");
          }}
          className="bg-red-500 hover:bg-red-600 text-white px-6 rounded-xl transition"
        >
          Clear
        </button>

      </div>

    </div>
  );
};

export default LabSearchBar;
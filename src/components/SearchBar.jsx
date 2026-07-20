const SearchBar = ({
  filteredCount,
  sortBy,
  setSortBy,
}) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center bg-white border border-gray-200 rounded-xl px-6 py-4">

      {/* Left */}

      <div>

        <h2 className="text-2xl font-bold text-slate-800">
          Medicines
        </h2>

        <p className="text-gray-500 mt-1">
          Showing {filteredCount} medicines
        </p>

      </div>

      {/* Right */}

      <div className="flex items-center gap-3 mt-5 md:mt-0">

        <span className="text-gray-500">
          Sort By
        </span>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-teal-500"
        >
          <option value="default">
            Popularity
          </option>

          <option value="name">
            Name
          </option>

          <option value="priceLow">
            Price: Low → High
          </option>

          <option value="priceHigh">
            Price: High → Low
          </option>

        </select>

      </div>

    </div>
  );
};

export default SearchBar;
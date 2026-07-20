import { FiSearch } from "react-icons/fi";

const BlogSearch = () => {
  return (
    <div className="relative w-full lg:w-80">
      <FiSearch
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        size={18}
      />

      <input
        type="text"
        placeholder="Search health topics..."
        className="w-full rounded-full border border-gray-300 py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-teal-500"
      />
    </div>
  );
};

export default BlogSearch;
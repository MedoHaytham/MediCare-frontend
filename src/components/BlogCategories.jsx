import { FiSearch } from "react-icons/fi";

const categories = [
  "All Articles",
  "Nutrition",
  "Fitness",
  "Mental Health",
  "Medical News",
];

const BlogCategories = () => {
  return (
    <section className="py-10">
      <div className="container mx-auto px-5">

        <div className="flex flex-col lg:flex-row justify-between gap-6">

          {/* Categories */}

          <div className="flex flex-wrap gap-3">

            {categories.map((category, index) => (

              <button
                key={index}
                className={`px-5 py-2 rounded-full transition-all duration-300 text-sm font-medium

                  ${
                    index === 0
                      ? "bg-teal-600 text-white"
                      : "bg-gray-100 hover:bg-teal-100"
                  }
                `}
              >
                {category}
              </button>

            ))}

          </div>

          {/* Search */}

          <div className="relative w-full lg:w-80">

            <FiSearch
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />

            <input
              type="text"
              placeholder="Search Health Topics..."
              className="w-full rounded-full border border-gray-200 py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />

          </div>

        </div>

      </div>
    </section>
  );
};

export default BlogCategories;
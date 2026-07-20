import { FiArrowRight } from "react-icons/fi";

const ArticleCard = ({
  image,
  category,
  date,
  readTime,
  title,
  description,
  author,
}) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2">

      {/* Image */}

      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Content */}

      <div className="p-6">

        <span className="inline-block px-3 py-1 rounded-full bg-teal-100 text-teal-700 text-xs font-semibold">
          {category}
        </span>

        <p className="text-gray-400 text-sm mt-4">
          {date} • {readTime}
        </p>

        <h3 className="text-2xl font-bold mt-3 text-slate-800 leading-snug">
          {title}
        </h3>

        <p className="text-gray-500 mt-3 leading-7">
          {description}
        </p>

        <div className="flex justify-between items-center mt-6">

          <span className="text-teal-600 font-semibold">
            {author}
          </span>

          <button className="flex items-center gap-2 text-teal-600 font-semibold hover:gap-3 transition-all">
            Read More
            <FiArrowRight size={18} />
          </button>

        </div>

      </div>
    </div>
  );
};

export default ArticleCard;
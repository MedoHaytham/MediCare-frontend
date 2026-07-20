const SmallBlogCard = ({
  image,
  category,
  title,
  date,
  readTime,
}) => {
  return (
    <div className="group flex flex-col sm:flex-row items-center gap-5 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 p-4">

      {/* Image */}

      <div className="overflow-hidden rounded-xl w-full sm:w-40 h-32 flex-shrink-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Content */}

      <div className="flex-1">

        <span className="inline-block bg-teal-100 text-teal-700 text-xs font-semibold px-3 py-1 rounded-full">
          {category}
        </span>

        <h3 className="mt-3 text-lg font-bold text-slate-800 group-hover:text-teal-600 transition-colors">
          {title}
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          {date} • {readTime}
        </p>

      </div>

    </div>
  );
};

export default SmallBlogCard;
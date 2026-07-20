import { Link } from "react-router-dom";
import { FiChevronRight } from "react-icons/fi";

const Breadcrumb = ({ page }) => {
  return (
    <div className="flex items-center gap-2 py-6 text-sm">

      <Link
        to="/"
        className="text-gray-500 hover:text-teal-600 transition"
      >
        Home
      </Link>

      <FiChevronRight className="text-gray-400" />

      <Link
        to="/"
        className="text-gray-500 hover:text-teal-600 transition"
      >
        Medicines
      </Link>

      <FiChevronRight className="text-gray-400" />

      <span className="font-semibold text-slate-800">
        {page}
      </span>

    </div>
  );
};

export default Breadcrumb;
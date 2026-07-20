import { Link } from "react-router-dom";

const RelatedMedicineCard = ({ medicine }) => {

  return (

    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition duration-300">

      <img
        src={medicine.image}
        alt={medicine.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">

        <h3 className="font-semibold text-xl">
          {medicine.name}
        </h3>

        <p className="text-gray-500 mt-2">
          {medicine.company}
        </p>

        <div className="flex justify-between items-center mt-6">

          <span className="text-teal-600 font-bold text-lg">
            ${medicine.price}
          </span>

          <Link
            to={`/medicine/${medicine.id}`}
            className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg"
          >
            View
          </Link>

        </div>

      </div>

    </div>

  );

};

export default RelatedMedicineCard;
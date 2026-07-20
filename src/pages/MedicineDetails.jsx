import { useParams } from "react-router-dom";
import { FaStar, FaShoppingCart, FaBolt } from "react-icons/fa";

import Breadcrumb from "../components/Breadcrumb";
import MedicineGallery from "../components/MedicineGallery";
import QuantitySelector from "../components/QuantitySelector";
import ReviewSection from "../components/ReviewSection";
import RelatedMedicines from "../components/RelatedMedicines";

import medicines from "../data/medicines";
import { useCart } from "../context/CartContext";

const MedicineDetails = () => {
  const { id } = useParams();

  const medicine = medicines.find(
    (item) => item.id === Number(id)
  );

  const { addToCart } = useCart();

  if (!medicine) {
    return (
      <div className="text-center py-32">
        <h2 className="text-4xl font-bold">
          Medicine Not Found
        </h2>
      </div>
    );
  }

  return (
    <div className="bg-[#F8FAFC] min-h-screen">

      <div className="max-w-7xl mx-auto px-6">

        <Breadcrumb page={medicine.name} />

        {/* Product */}

        <div className="grid lg:grid-cols-2 gap-14">

          {/* Left */}

          <MedicineGallery image={medicine.image} />

          {/* Right */}

          <div>

            <span
              className={`px-4 py-2 rounded-full text-sm font-semibold ${
                medicine.stock
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {medicine.stock
                ? "In Stock"
                : "Out of Stock"}
            </span>

            <p className="text-teal-600 font-semibold mt-6">
              {medicine.category}
            </p>

            <h1 className="text-5xl font-bold mt-2">
              {medicine.name}
            </h1>

            <p className="text-gray-500 mt-3">
              {medicine.company}
            </p>

            {/* Rating */}

            <div className="flex items-center gap-3 mt-6">

              <FaStar className="text-yellow-500" />

              <span className="font-semibold">
                {medicine.rating}
              </span>

              <span className="text-gray-500">
                ({medicine.reviews} Reviews)
              </span>

            </div>

            {/* Price */}

            <div className="flex items-center gap-4 mt-8">

              <span className="text-4xl font-bold text-teal-600">
                ${medicine.price}
              </span>

              <span className="text-gray-400 text-xl line-through">
                ${(medicine.price + 8).toFixed(2)}
              </span>

            </div>

            {/* Description */}

            <div className="mt-10">

              <h2 className="text-2xl font-bold">
                Description
              </h2>

              <p className="text-gray-600 leading-8 mt-4">
                {medicine.description}
              </p>

            </div>

            {/* Dosage */}

            <div className="mt-10">

              <h2 className="text-2xl font-bold">
                Dosage
              </h2>

              <p className="text-gray-600 mt-4 leading-8">
                {medicine.dosage}
              </p>

            </div>

            {/* Quantity */}

            <div className="mt-10">

              <QuantitySelector />

            </div>

            {/* Buttons */}

            <div className="flex flex-wrap gap-5 mt-10">

              <button
                onClick={() => addToCart(medicine)}
                className="flex items-center gap-3 bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-xl transition"
              >
                <FaShoppingCart />

                Add To Cart
              </button>

              <button
                className="flex items-center gap-3 border-2 border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white px-8 py-4 rounded-xl transition"
              >
                <FaBolt />

                Buy Now
              </button>

            </div>

          </div>

        </div>

        {/* Reviews */}

        <ReviewSection />

        {/* Related */}

        <RelatedMedicines />

      </div>

    </div>
  );
};

export default MedicineDetails;
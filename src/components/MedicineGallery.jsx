import { useState } from "react";
import { FiZoomIn } from "react-icons/fi";

const MedicineGallery = ({ image }) => {
  const images = [
    image,
    "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=900",
    "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=900",
    "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=900",
  ];

  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div className="space-y-5">

      {/* Main Image */}

      <div className="relative bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden group">

        <img
          src={selectedImage}
          alt="Medicine"
          className="w-full h-[500px] object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Zoom Icon */}

        <div className="absolute top-4 right-4 bg-white rounded-full p-3 shadow-md">
          <FiZoomIn className="text-gray-700" />
        </div>

      </div>

      {/* Thumbnails */}

      <div className="grid grid-cols-4 gap-4">

        {images.map((img, index) => (

          <button
            key={index}
            onClick={() => setSelectedImage(img)}
            className={`overflow-hidden rounded-xl border-2 transition
              ${
                selectedImage === img
                  ? "border-teal-600"
                  : "border-gray-200 hover:border-teal-400"
              }`}
          >
            <img
              src={img}
              alt={`Medicine ${index + 1}`}
              className="h-24 w-full object-cover"
            />
          </button>

        ))}

      </div>

    </div>
  );
};

export default MedicineGallery;
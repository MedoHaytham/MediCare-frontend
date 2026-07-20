import { FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";

const hospitals = [
  {
    id: 1,
    name: "MediCare Central Hospital",
    address: "123 Health Street, City Center",
    distance: "2.4 km away",
    type: "Level 1 Trauma",
  },
  {
    id: 2,
    name: "City General Hospital",
    address: "45 Main Road, Downtown",
    distance: "4.1 km away",
    type: "Emergency",
  },
  {
    id: 3,
    name: "National Medical Center",
    address: "78 Hospital Avenue",
    distance: "5.8 km away",
    type: "24/7 ER",
  },
];

const NearbyHospitals = () => {
  return (
    <section className="py-16">

      <h2 className="text-4xl font-bold mb-10">
        Nearby Trauma Centers
      </h2>

      <div className="grid lg:grid-cols-2 gap-10">

        {/* Left Side */}

        <div className="space-y-5">

          {hospitals.map((hospital) => (

            <div
              key={hospital.id}
              className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
            >

              <div className="flex justify-between items-start">

                <div>

                  <h3 className="text-xl font-bold">
                    {hospital.name}
                  </h3>

                  <p className="text-gray-500 mt-2 flex items-center gap-2">
                    <FaMapMarkerAlt />
                    {hospital.address}
                  </p>

                  <p className="text-sm text-gray-400 mt-2">
                    {hospital.distance}
                  </p>

                </div>

                <span className="bg-teal-100 text-teal-600 px-3 py-1 rounded-full text-sm">
                  {hospital.type}
                </span>

              </div>

              <button className="mt-6 text-teal-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">

                Get Directions

                <FaArrowRight />

              </button>

            </div>

          ))}

        </div>

        {/* Right Side */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

          <img
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200"
            alt="Hospital"
            className="w-full h-full object-cover min-h-[500px]"
          />

        </div>

      </div>

    </section>
  );
};

export default NearbyHospitals;
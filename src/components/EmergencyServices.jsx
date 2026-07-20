import {
  FaAmbulance,
  FaHospital,
  FaTint,
  FaShieldAlt,
  FaPhoneAlt,
} from "react-icons/fa";

const services = [
  {
    id: 1,
    title: "Ambulance",
    description: "Immediate ambulance dispatch available 24/7.",
    number: "102",
    color: "bg-red-100 text-red-600",
    icon: <FaAmbulance />,
  },
  {
    id: 2,
    title: "Hospitals",
    description: "Find the nearest emergency hospital instantly.",
    number: "1122",
    color: "bg-teal-100 text-teal-600",
    icon: <FaHospital />,
  },
  {
    id: 3,
    title: "Blood Bank",
    description: "Locate available blood banks and donors nearby.",
    number: "0800-BLOOD",
    color: "bg-rose-100 text-rose-600",
    icon: <FaTint />,
  },
  {
    id: 4,
    title: "Police",
    description: "Connect with local police in emergencies.",
    number: "15",
    color: "bg-blue-100 text-blue-600",
    icon: <FaShieldAlt />,
  },
];

const EmergencyServices = () => {
  return (
    <section className="py-16">

      <div className="text-center mb-12">

        <h2 className="text-4xl font-bold text-slate-800">
          Emergency Hotline Services
        </h2>

        <p className="text-gray-500 mt-3">
          One tap access to the most important emergency services.
        </p>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        {services.map((service) => (

          <div
            key={service.id}
            className="bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-xl transition"
          >

            <div
              className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6 ${service.color}`}
            >
              {service.icon}
            </div>

            <h3 className="text-2xl font-bold text-slate-800">
              {service.title}
            </h3>

            <p className="text-gray-500 leading-7 mt-4">
              {service.description}
            </p>

            <button className="mt-8 w-full bg-slate-900 hover:bg-red-600 text-white py-3 rounded-xl flex items-center justify-center gap-2 transition">

              <FaPhoneAlt />

              Call {service.number}

            </button>

          </div>

        ))}

      </div>

    </section>
  );
};

export default EmergencyServices;
import {
  FaFirstAid,
  FaTint,
  FaUserFriends,
  FaFileMedical,
  FaDownload,
  FaCheckCircle,
} from "react-icons/fa";

const tips = [
  {
    icon: <FaFirstAid />,
    title: "Basic First Aid Kit",
    text: "Always keep bandages, antiseptic, gloves and pain relief medicine ready.",
  },
  {
    icon: <FaTint />,
    title: "Know Your Blood Type",
    text: "Keep your blood group information available for emergencies.",
  },
  {
    icon: <FaUserFriends />,
    title: "Emergency Contacts",
    text: "Save family members and emergency services on speed dial.",
  },
  {
    icon: <FaFileMedical />,
    title: "Medical History",
    text: "Carry allergies, medications and health records with you.",
  },
];

const EmergencyPreparedness = () => {
  return (
    <section className="mt-20 mb-10">

      <div className="bg-slate-900 rounded-3xl p-12 text-white">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left */}

          <div>

            <span className="bg-red-500 px-4 py-2 rounded-full text-sm font-semibold">
              Emergency Preparedness
            </span>

            <h2 className="text-4xl font-bold mt-6 leading-tight">
              Be Ready Before
              <span className="block text-teal-400">
                Emergencies Happen
              </span>
            </h2>

            <p className="text-slate-300 mt-6 leading-8">
              A few simple preparations can save valuable time during
              medical emergencies. Keep important information accessible
              and always stay prepared.
            </p>

            <button className="mt-10 bg-teal-600 hover:bg-teal-700 px-8 py-4 rounded-xl font-semibold flex items-center gap-3 transition">

              <FaDownload />

              Download Emergency Guide

            </button>

          </div>

          {/* Right */}

          <div className="grid sm:grid-cols-2 gap-6">

            {tips.map((tip, index) => (

              <div
                key={index}
                className="bg-slate-800 rounded-2xl p-6 border border-slate-700 hover:border-teal-500 transition"
              >

                <div className="w-14 h-14 rounded-xl bg-teal-600 flex items-center justify-center text-2xl mb-5">

                  {tip.icon}

                </div>

                <h3 className="text-xl font-bold">
                  {tip.title}
                </h3>

                <p className="text-slate-400 mt-4 leading-7">
                  {tip.text}
                </p>

                <div className="flex items-center gap-2 text-green-400 mt-6">

                  <FaCheckCircle />

                  <span>Recommended</span>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default EmergencyPreparedness;
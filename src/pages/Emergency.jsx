import EmergencyHero from "../components/EmergencyHero";
import EmergencyServices from "../components/EmergencyServices";
import NearbyHospitals from "../components/NearbyHospitals";
import EmergencyPreparedness from "../components/EmergencyPreparedness";


const Emergency = () => {
  return (
    <section className="bg-[#F8FAFC] min-h-screen">

      <div className="max-w-7xl mx-auto px-6 py-10">

        <EmergencyHero />

        <EmergencyServices />

        <NearbyHospitals />

        <EmergencyPreparedness />

      </div>

    </section>
  );
};

export default Emergency;
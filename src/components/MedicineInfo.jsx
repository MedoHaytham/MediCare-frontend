const MedicineInfo = ({ medicine }) => {

  return (

    <div className="mt-10 border rounded-2xl bg-white">

      <div className="grid grid-cols-2">

        <div className="border-b border-r p-5 font-semibold">
          Category
        </div>

        <div className="border-b p-5">
          {medicine.category}
        </div>

        <div className="border-b border-r p-5 font-semibold">
          Company
        </div>

        <div className="border-b p-5">
          {medicine.company}
        </div>

        <div className="border-b border-r p-5 font-semibold">
          Availability
        </div>

        <div className="border-b p-5 text-green-600">
          In Stock
        </div>

        <div className="border-r p-5 font-semibold">
          Delivery
        </div>

        <div className="p-5">
          2–3 Business Days
        </div>

      </div>

    </div>

  );

};

export default MedicineInfo;
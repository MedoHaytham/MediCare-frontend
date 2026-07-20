import { useState } from "react";

const ProductTabs = ({ medicine }) => {

  const [tab, setTab] = useState("description");

  return (

    <div className="mt-20">

      <div className="flex gap-6 border-b">

        {["description", "dosage", "side effects"].map((item) => (

          <button
            key={item}
            onClick={() => setTab(item)}
            className={`pb-4 capitalize font-semibold ${
              tab === item
                ? "text-teal-600 border-b-2 border-teal-600"
                : "text-gray-500"
            }`}
          >
            {item}
          </button>

        ))}

      </div>

      <div className="bg-white rounded-b-2xl p-8 shadow-sm">

        {tab === "description" && (

          <p className="leading-8 text-gray-600">
            {medicine.description}
          </p>

        )}

        {tab === "dosage" && (

          <p className="leading-8 text-gray-600">
            {medicine.dosage}
          </p>

        )}

        {tab === "side effects" && (

          <ul className="list-disc pl-6 space-y-3 text-gray-600">

            <li>Nausea</li>
            <li>Dizziness</li>
            <li>Mild headache</li>

          </ul>

        )}

      </div>

    </div>

  );

};

export default ProductTabs;
import React from "react";
import { NavLink } from "react-router-dom";

const supplies = [
  {
    id: "101",
    name: "potting soil",
    type: "indoor or outdoor",
    location: "large shed",
    size: "1.5",
    units: "cu. ft.",
    remainingAmount: "20",
    imageLocation:
      "https://helpwithapi.com/images/eb-stone-ednas-potting-soil.png",
  },

  {
    id: "102",
    name: "pumice",
    type: "indoor",
    location: "large shed",
    size: "1.5",
    units: "lb",
    remainingAmount: "20",
    imageLocation: "https://helpwithapi.com/images/eb-stone-pumice-2-gal.png",
  },

  {
    id: "103",
    name: "cactus & succulent soil",
    type: "indoor",
    location: "small shed",
    size: "1.5",
    units: "cu. ft.",
    remainingAmount: "60",
    imageLocation:
      "https://helpwithapi.com/images/cactus-jungle-potting-soil.png",
  },

  {
    id: "104",
    name: "potting soil",
    type: "outdoor",
    location: "large shed",
    size: "1.5",
    units: "cu. ft.",
    remainingAmount: "20",
    imageLocation:
      "https://helpwithapi.com/images/eb-stone-cactus-succulent.png",
  },
];

export default function SuppliesPage() {
  return (
    <div className="py-8">
      <h2 className="text-4xl font-bold text-grey-900 mb-6">Our Supplies</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {supplies.map((supply) => (
          <div
            key={supply.id}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-200"
          >
            <h3 className="text-2xl font-semibold text-indigo-700 mb-2">
              {supply.name}
            </h3>
            <p className="text-gray-600 mb-4">{supply.type}</p>
            <img
              alt={`${supply.name} photo here`}
              src={supply.imageLocation}
              className="object-cover object-center rounded-full h-48 w-96"
            />
            <NavLink
              to={`/supplies/${supply.id}`}
              className={
                "inline-block bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-md transition duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-75"
              }
            >
              View Details
            </NavLink>
          </div>
        ))}
      </div>
    </div>
  );
}

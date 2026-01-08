import React from "react";
import { useParams, useNavigate } from "react-router-dom";

import Button from "../components/Button";

export default function SuppliesDetailPage() {
  const { supplyId } = useParams();
  console.log("in SuppliesDetailPage the supplyId is ", supplyId);
  const navigate = useNavigate();

  const supplyData = {
    101: {
      name: "potting soil",
      type: "indoor or outdoor",
      location: "large shed",
      size: "1.5",
      units: "cu. ft.",
      remainingAmount: "20",
      imageLocation:
        "https://helpwithapi.com/images/eb-stone-ednas-potting-soil.png",
    },
    102: {
      name: "pumice",
      type: "indoor",
      location: "large shed",
      size: "1.5",
      units: "lb",
      remainingAmount: "20",
      imageLocation: "https://helpwithapi.com/images/eb-stone-pumice-2-gal.png",
    },
    103: {
      name: "cactus & succulent soil",
      type: "indoor",
      location: "small shed",
      size: "1.5",
      units: "cu. ft.",
      remainingAmount: "60",
      imageLocation:
        "https://helpwithapi.com/images/cactus-jungle-potting-soil.png",
    },

    104: {
      name: "potting soil",
      type: "outdoor",
      location: "large shed",
      size: "1.5",
      units: "cu. ft.",
      remainingAmount: "20",
      imageLocation:
        "https://helpwithapi.com/images/eb-stone-cactus-succulent.png",
    },
  };

  const supply = supplyData[supplyId];

  if (!supply) {
    return (
      <div className="text-center py-8">
        <h2 className="text-3xl font-bold text-red-600">Product not found!</h2>
        <p className="text-lg text-gray-700">
          <Button label="Go Back" onClick={() => navigate(-1)} />
        </p>
      </div>
    );
  }

  return (
    <div className="py-8 bg-blue-50 rounded-lg shadow-inner">
      <h2 className="text-4xl font-bold text-gray-900 mb-4">{supply.name}</h2>
      <p>{`Located in ${supply.location}.`}</p>
      <p className="text-gray-800 text-sm">
        Supply ID:{" "}
        <span className="font-mono bg-gray-200 px-2 py-1 rounded-2xl">
          {supplyId}
        </span>
      </p>
      <img
        alt={`${supply.name} photo here`}
        src={supply.imageLocation}
        className="object-cover object-center"
      />
      <Button onClick={() => navigate("/supplies")}>Back to Supplies</Button>
    </div>
  );
}

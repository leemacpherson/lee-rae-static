import React from "react";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="text-center py-12 bg-red-50 rounded-lg shadow-md border border-red-50">
      <h2 className="text-6xl font-extrabold text-red-700 mb-4">404</h2>
      <p className="text-2xl text-gray-800 mb-6">
        Oops! The page you're looking for does not exist.
      </p>
      <Button
        onClick={() => navigate("/")}
        addClasses={
          "inline-block bg-red-600 hover:bg-red-700 py-3 px-6 rounded-full"
        }
      >
        Go to Home Page
      </Button>
    </div>
  );
}

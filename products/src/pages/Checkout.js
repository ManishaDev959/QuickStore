import React from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const navigate = useNavigate();

  const handleContinueShopping = () => {
    navigate("/products");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-xl shadow-lg max-w-md w-full p-8 text-center">
       
        <div className="flex justify-center mb-6">
          <svg
            className="w-16 h-16 text-green-500"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

    
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Yay! Order Placed Successfully
        </h2>
        <p className="text-gray-600 mb-6">
          Your item will be shipped soon. Thank you for shopping with us!
        </p>

   
        <button
          onClick={handleContinueShopping}
          className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-lg font-semibold transition"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

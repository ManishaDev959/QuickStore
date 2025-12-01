import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import productsData from "../mock/products.json";

export default function Products() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts(productsData);
  }, []);

  const handleProductClick = (id) => {
    navigate(`/products/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition cursor-pointer overflow-hidden"
            onClick={() => handleProductClick(product.id)}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-32 h-32 object-cover mx-auto"
            />

            <div className="p-4">
              <h2 className="text-xl font-semibold mb-1 text-gray-800">
                {product.name}
              </h2>

              <p className="text-gray-600 text-sm mb-3">
                {product.shortDescription}
              </p>

              <p className="text-lg font-bold text-blue-600">
                Rs. {product.price} /-
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import productsData from "../mock/products.json";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const prod = productsData.find((p) => p.id === parseInt(id));
    setProduct(prod);
  }, [id]);

  if (!product) return <div className="p-6">Product not found.</div>;

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ ...product, quantity: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    navigate("/cart");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start pt-12 px-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-4xl flex flex-col md:flex-row gap-6 p-6 md:p-8">

        <div className="flex-shrink-0 flex justify-center md:justify-start">
          <img
            src={product.image}
            alt={product.name}
            className="w-60 h-60 md:w-72 md:h-72 object-contain rounded-lg"
          />
        </div>


        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold text-gray-800">
              {product.name}
            </h1>
            <p className="text-gray-500 text-sm md:text-base mt-2">{product.category}</p>
            <p className="text-gray-700 text-base md:text-lg mt-3">{product.fullDescription}</p>
            <p className="text-blue-600 font-bold text-2xl md:text-3xl mt-4">
              Rs. {product.price} /-
            </p>
          </div>

          <button
            onClick={handleAddToCart}
            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 px-8 rounded-lg font-semibold w-full md:w-1/2 transition"
          >
            Add to Cart
          </button>
          <button
            onClick={() => navigate("/products")}
            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 px-8 rounded-lg font-semibold w-full md:w-1/2 transition"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );


}

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [savedItems, setSavedItems] = useState([]);
  const [notification, setNotification] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    const storedSaved = JSON.parse(localStorage.getItem("savedItems")) || [];
    setCart(storedCart);
    setSavedItems(storedSaved);
  }, []);

  const updateQuantity = (index, delta) => {
    const newCart = [...cart];
    newCart[index].quantity += delta;
    if (newCart[index].quantity < 1) newCart[index].quantity = 1;
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const removeItem = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const saveForLater = (index) => {
    const newCart = [...cart];
    const item = newCart[index];
    newCart.splice(index, 1);

    const newSaved = [...savedItems, { ...item }];
    setCart(newCart);
    setSavedItems(newSaved);

    localStorage.setItem("cart", JSON.stringify(newCart));
    localStorage.setItem("savedItems", JSON.stringify(newSaved));
    showNotification(`${item.name} saved for later`);
  }

  const showNotification = (message) => {
    debugger
    setNotification(message);

    setTimeout(() => {
      setNotification(null);
    }, 2000);
  };


  const grandTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cart.length === 0)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-gray-700 space-y-4">
        <p>Your cart is empty.</p>
        <button
          onClick={() => navigate("/products")}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Go to Products
        </button>
      </div>
    );

  return (


    <div className="min-h-screen bg-gray-100 p-6 relative">
      {notification && (
        <div className="fixed bottom-6 right-6 z-[99999] animate-fadeIn">
          <div className="bg-gray-900 text-white px-4 py-3 rounded-lg shadow-lg text-sm">
            {notification}
          </div>
        </div>
      )}

      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Your Cart
      </h1>

      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-lg p-6 space-y-4">
        {cart.map((item, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row items-center justify-between border-b pb-4"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded"
              />
              <div>
                <h2 className="text-lg font-semibold">{item.name}</h2>
                <p className="text-gray-600">Rs.{item.price} /-</p>
              </div>
            </div>

            <div className="flex items-center mt-4 md:mt-0 gap-2">
              <button
                onClick={() => updateQuantity(index, -1)}
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
              >
                -
              </button>
              <span className="px-2">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(index, 1)}
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
              >
                +
              </button>
            </div>

            <div className="mt-4 md:mt-0 text-lg font-semibold">
              Rs.{item.price * item.quantity} /-
            </div>

            <button
              onClick={() => removeItem(index)}
              className="mt-4 md:mt-0 text-red-600 hover:underline"
            >
              Remove
            </button>

            <button
              onClick={() => saveForLater(index)}
              className="mt-4 md:mt-0 text-red-600 hover:underline"
            >
              Save For Later
            </button>
          </div>
        ))}




        <div className="flex flex-col md:flex-row justify-between items-center mt-6 gap-2 md:gap-4">
          <button
            onClick={() => navigate("/products")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded w-full md:w-auto"
          >
            Continue Shopping
          </button>

          <button
            onClick={() => navigate("/checkout")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded w-full md:w-auto"
          >
            Proceed to Checkout
          </button>

          <div className="text-lg font-bold mt-2 md:mt-0">
            Grand Total: Rs.{grandTotal} /-
          </div>
        </div>

      </div>


    </div>
  );
}

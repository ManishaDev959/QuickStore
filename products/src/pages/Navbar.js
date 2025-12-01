import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUserContext } from "../context/UserContext";

export default function Navbar() {
  const { state, dispatch, ACTIONS } = useUserContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch({ type: ACTIONS.LOGOUT });
    navigate("/");
  };

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      <Link to="/products" className="font-bold text-xl">
      QuickBuy
      </Link>

      <div className="flex items-center gap-4">
        {state.user ? (
          <>
            <span className="hidden sm:inline">Hello, {state.user.email}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-1 rounded"
            >
              Logout
            </button>
          </>
        ) : null}
      </div>
    </nav>
  );
}

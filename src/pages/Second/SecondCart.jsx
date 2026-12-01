import { BiArrowBack } from "react-icons/bi";
import React from "react";
import Cart from "../../components/Cart.jsx";
import { Link, useParams } from "react-router-dom";

const SecondCart = () => {
  let { id } = useParams();
  return (
    <div className="bg-bun-100">
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6">
        <Link
          to={`/menu/${id}`}
          className="group inline-flex items-center gap-2 rounded-full border border-bun-200 bg-white px-4 py-2 text-sm font-semibold text-patty-800 transition hover:border-ketchup-500 hover:text-ketchup-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500 sm:text-base"
        >
          <BiArrowBack
            aria-hidden="true"
            className="text-xl transition group-hover:-translate-x-0.5"
          />
          Back
        </Link>
      </div>
      <Cart onhotel={true}></Cart>
    </div>
  );
};

export default SecondCart;

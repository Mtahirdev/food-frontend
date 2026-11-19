import React from "react";
import Cart from "../components/Cart.jsx";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import Checkout from "../components/Checkout.jsx";

const Cartpage = () => {
  return (
    <div>
      <Navbar></Navbar>
      <Cart></Cart>
      <Footer></Footer>
    </div>
  );
};

export default Cartpage;

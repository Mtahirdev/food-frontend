import React from "react";
import Navbar from "../components/Navbar";
import DealsCombos from "../components/DealsCombos";
import PopularItems from "../components/PopularItems";
import Reviews from "../components/Reviews";
import Footer from "../components/Footer";

const Dealspage = () => {
  return (
    <div>
      <Navbar></Navbar>
      <DealsCombos></DealsCombos>
      <PopularItems></PopularItems>
      <Reviews></Reviews>
      <Footer></Footer>
    </div>
  );
};

export default Dealspage;

import React from "react";
import Navbar from "../components/Navbar";
import Menu from "../components/Menu";
import PopularItems from "../components/PopularItems";
import DealsCombos from "../components/DealsCombos";
import Reviews from "../components/Reviews";
import Footer from "../components/Footer";

const Menupage = () => {
  return (
    <div>
      <Navbar></Navbar>
      <Menu></Menu>
      <PopularItems></PopularItems>
      <DealsCombos></DealsCombos>
      <Reviews></Reviews>
      <Footer></Footer>
    </div>
  );
};

export default Menupage;

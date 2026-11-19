import React from "react";
import Navbar from "../components/Navbar.jsx";
import Slider from "../components/Slider.jsx";
import CategoriesStrip from "../components/CategoriesStrip.jsx";
import PopularItems from "../components/PopularItems.jsx";
import DealsCombos from "../components/DealsCombos.jsx";
import Reviews from "../components/Reviews.jsx";
import Footer from "../components/Footer.jsx";
import Menu from "../components/Menu.jsx";

const Homepage = () => {
  return (
    <>
      <Navbar></Navbar>
      <Slider></Slider>
      <CategoriesStrip></CategoriesStrip>
      <PopularItems></PopularItems>
      <DealsCombos></DealsCombos>
      <Reviews></Reviews>
      <Footer></Footer>
    </>
  );
};

export default Homepage;

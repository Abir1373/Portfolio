import React from "react";
import { Outlet } from "react-router";
import Navbar from "../pages/shared/navbar/Navbar";
import Footer from "../pages/shared/footer/Footer";

const EntryLayout = ({ children }) => {
  return (
    <div className="mx-auto w-4/6">
      <Navbar></Navbar>
      <Outlet>{children}</Outlet>
      <Footer></Footer>
    </div>
  );
};

export default EntryLayout;

import React from "react";
import logo from "../../../assets/D.jpg";
import { Link } from "react-router";

const Logo = () => {
  return (
    <Link to="/">
      <div className="flex items-end gap-4">
        <img className="w-12 h-8 rounded-xl" src={logo} alt="" />
        <p className="text-2xl -ml-2 font-extrabold text-orange-400">DAM</p>
      </div>
    </Link>
  );
};

export default Logo;

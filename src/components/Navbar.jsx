import React from "react";
import MenuLink from "./MenuLink";
import Button from "./Button";

const Navbar = () => {
  return (
    <nav className="w-full flex justify-between items-center p-4 bg-[#FCFCFC] border-b border-b-[#00000016] fixed top-0 left-0">
      <div>
        <img src="/assets/logo.avif" alt="" className="w-25" />
      </div>
      <div className="hidden md:flex md:gap-5 md:items-center">
        <MenuLink />
        <button className="w-27 py-2.5 border border-black rounded-full text-sm text-black font-normal cursor-pointer">
          Log in
        </button>
       <Button/>
      </div>
      <i className="ri-menu-line md:hidden block text-3xl text-gray-500 font-extralight" ></i>
    </nav>
  );
};

export default Navbar;

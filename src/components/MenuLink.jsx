import React from "react";

const MenuLink = () => {
  const menuLinks = ["Features", "Customers", "Blog", "Pricing"];

  return (
    <>
      {menuLinks.map((link, idx) => (
        <a
          key={idx}
          className="cursor-pointer text-[#4e4c4c] text-[15px] font-medium hover:scale-115 transition-all duration-500 hover:text-gray-500 font-[Inter]"
        >
          {link}
        </a>
      ))}
    </>
  );
};

export default MenuLink;

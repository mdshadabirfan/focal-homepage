import React from "react";
import { GrLinkedin } from "react-icons/gr";

const Footer = () => {
  return (
    <footer className="w-full bg-[#33120A] mt-10 px-10 pt-20 pb-10 ">
      <div className="flex justify-between pb-10">
        <div className="flex flex-col gap-15">
        <img
          src="https://framerusercontent.com/images/iQ7UIwyNpoowi6u6xU8TwQ2M.png?width=501&height=209"
          className="w-28"
          alt=""
        />
        <div>
          <p className="text-[1rem] text-white mb-4">Follow us on:</p>
          <GrLinkedin className="text-white bg-transparent text-xl rounded-sm font-light" />
        </div>
      </div>
      <div className="text-white flex gap-40 pr-20">
        <div>
          <h3 className="text-2xl font-semibold mb-4">Features</h3>
          <p className="mb-1">Asset Library</p>
          <p className="mb-1">Reports</p>
          <p className="mb-1">Creative Boards</p>
        </div>
        <div>
          <h3 className="text-2xl font-semibold mb-4">Resources</h3>
          <p className="mb-1">Blog</p>
          <p className="mb-1">Customer Stories</p>
          <p className="mb-1">Changelog</p>
          <p className="mb-1">Privacy Policy</p>
          <p className="mb-1">API Documentation</p>
        </div>
      </div>
      </div>
      <div className="w-full h-[0.5px] bg-[#2b2b2c] "></div>
      <p className="text-center text-white pt-10 text-sm">© 2026 Focal Technologies Oy.</p>
    </footer>
  );
};

export default Footer;

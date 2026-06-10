import React from "react";
import Button from "./Button";

const Hero = () => {
  return (
    <div className="max-w-360 min-w-[320px] h-screen pt-10 m-auto flex flex-col items-center justify-center bg-linear-to-r from-[#FCFCFC] to-[#FCFAFB]">
      <div className="max-w-210 max-h-[90vh] text-center flex items-center flex-col gap-6">
        <h1 className="font-[Inter] font-semibold text-4xl md:text-7xl tracking-tight leading-19">
          Scale creative ops with AI, not headcount
        </h1>
        <p
          className="text-[#101011cc] font-medium text-[20px] leading-7"
        >
          Focal is the AI DAM platform that tags and organizes your creatives,
          tracks their performance and automates steps of your creative process.
        </p>
        <Button/>
        
      </div>
      
    </div>
  );
};

export default Hero;

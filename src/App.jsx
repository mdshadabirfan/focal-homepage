import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
const App = () => {
  return (
    <div className="bg-[#FCFCFC]">
      <Navbar />
      <Hero />
      <div className="px-10">
        <video
          src="/assets/videos/hero_cover.mp4"
          autoPlay
          muted
          className="w-323 rounded-3xl shadow-2xl"
        ></video>
      </div>
      <Footer />
    </div>
  );
};

export default App;

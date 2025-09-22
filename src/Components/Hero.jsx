import React from "react";
import spaceimg from "../assets/spaceimg.png"
import spaceman from "../assets/spaceman.png"

const Hero = () => {
  return (
    <div className="bg-black text-white font-sans min-h-screen">
      <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-16">
        <div className="max-w-xl space-y-6">
          <img src={spaceimg} alt="spaceimg" />
        </div>
        <div className="mt-12 md:mt-0">
         <img src={spaceman} alt="spaceman" />
        </div>
      </section>
    </div>
  );
};

export default Hero;

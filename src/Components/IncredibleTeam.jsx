import React from "react";
import lazirusimg from "../assets/lazirusimg.png";
import mehekimg from "../assets/mehekimg.png";
import fredimg from "../assets/fredimg.png";
import henryimg from "../assets/henryimg.png"

const IncredibleTeam = () => {
  return (
    <div className="layout text-center p-2 bg-black">
      <h1 className="text-white text-2xl">Our incredible team</h1>
      <p className="text-gray-500 text-xs my-4">
        Meet the people powering innovation, collaboration, and extraordinary
        <br />
        results every day.
      </p>
      <div className="flex flex-col md:flex-row gap-2 justify-between">
        <div className="border py-2 border-[#4B4B4B] bg-black rounded-xl md:w-[22%]">
          <img src={lazirusimg} alt={lazirusimg} className="w-full h-[80%]" />
          <h2 className="text-white my-2">Lizarius Ghuna</h2>
          <p className="text-sm text-gray-500">Cosmos head & Co founder</p>
        </div>
        <div className="border  py-2 border-[#4B4B4B] bg-black rounded-xl md:w-[22%]">
          <img src={mehekimg} alt={mehekimg} className="w-full h-[80%]" />
          <h2 className="text-white my-2">Mehek Chopra</h2>
          <p className="text-sm text-gray-500">Lead satellite</p>
        </div>
        <div className="border py-2 border-[#4B4B4B] bg-black rounded-xl md:w-[22%]">
          <img src={fredimg} alt={fredimg} className="w-full h-[80%]" />
          <h2 className="text-white my-2">Fred Thomas</h2>
          <p className="text-sm text-gray-500">Bio-tech specialist</p>
        </div>
        <div className="border py-2 border-[#4B4B4B] bg-black rounded-xl md:w-[22%]">
          <img src={henryimg} alt={henryimg} className="w-full h-[80%]" />
          <h2 className="text-white my-2">Harry James</h2>
          <p className="text-sm text-gray-500">Lead quantum processor</p>
        </div>
      </div>
    </div>
  );
};

export default IncredibleTeam;

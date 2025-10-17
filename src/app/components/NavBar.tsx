"use client";
import React from "react";
import { SiDevpost } from "react-icons/si";

const NavBar = () => {


  return (
    <header
      className="sticky top-0 z-50 w-full shadow-md bg-[#415F9D] text-white"
      
    >
      <nav className="max-w-7xl mx-auto h-16 px-4 md:px-8 flex items-center justify-center">
        {/* Logo + Brand Name */}
        <div className="flex items-center cursor-pointer">
          <div className="text-2xl text-yellow-400">
            <SiDevpost />
          </div>
          <span className="text-lg md:text-xl font-semibold tracking-wide">
            evFinder
          </span>
        </div>
      </nav>
    </header>
  );
};

export default NavBar;

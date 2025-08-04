'use client';

import { BiArrowFromLeft } from "react-icons/bi";
import Logo from "@/assets/sass-logo.png";
import Image from "next/image";
import { IoMdMenu } from "react-icons/io";

export const Header = () => {
  return (
    <header className="sticky top-0 backdrop-blur-sm">
      
      <div className="flex justify-center items-center py-3 bg-black text-white gap-3">
        
        <p className="text-white/60 hidden md:block">
        Streamline your workflow and boost your product</p>
        <div className="inline-flex gap-1 items-center">
          <p>get started for free</p>
          <BiArrowFromLeft className="h-4 w-4 inline-flex justify-center items-center" />
        </div>
      </div>
      <div className="py-5">
        <div className="container">
          <div className="flex items-center justify-between">
            <Image src={Logo} alt="saas-logo" height={40} width={40} />
            <IoMdMenu className="h-5 w-5 md:hidden" />
            <nav className="hidden md:flex gap-6 text-black/60 items-center">
            
              <a href="#">Features</a>
              <a href="#">Pricing</a>
              <a href="#">Testimonials</a>
              <a href="#">FAQ</a>
              <a href="#">Contact</a>
              <button className="bg-black text-white px-4 py-2 rounded-lg font-medium inline-flex justify-center tracking-tight">Get started</button>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

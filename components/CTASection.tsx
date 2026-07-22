"use client";

import React from "react";
import { Headphones } from "lucide-react"; // example icon, replace with your own


type HomeCardProps = {
  formFunction: (open: boolean) => void; // function that takes a boolean
};

export default function CTASection({ formFunction }: HomeCardProps) {
  return (
    <div className="w-full  cta-grad border border-universal mx-auto max-w-[85rem] py-8 md:py-16 md:px-12 px-6 bg-universal rounded-xl flex items-center md:justify-between md:flex-row flex-col gap-6 scroll-mt-28">
      {/* Left side: Icon + Text */}
      <div className="flex gap-8 md:flex-row flex-col md:items-start items-center">
        <div className="w-20 h-20 flex-shrink-0 bg-slate-200/35 rounded-xl p-1">
          <div className="w-full h-full bg-white rounded-xl p-2 flex items-center justify-center">
            <Headphones className="w-full h-full text-universal" />
          </div>
        </div>
        <div className="md:text-start text-center">
          <h1 className="text-xl md:text-3xl font-semibold text-white font-circular">
            Want to Learn More About Our Training Solutions?
          </h1>
          <h4 className="text-base hidden sm:block md:text-lg mt-2 max-w-xl font-medium text-neutral-100 font-circular">
            Get Expert Guidance for Your Team’s Success!
          </h4>
        </div>
      </div>

      {/* Right side: Button */}
      <button className="cta-button w-full max-w-[200px] py-2 sm:px-4 sm:py-3 mt-4 rounded-lg text-blue-500 bg-white text-xl font-semibold flex items-center justify-center gap-1 font-circular hover:scale-105 transition-transform" onClick={()=>formFunction(true)}>
        Contact Us
        <svg
          stroke="currentColor"
          fill="currentColor"
          viewBox="0 0 512 512"
          className="w-4 h-4"
        >
          <path d="M294.1 256L167 129c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.3 34 0L345 239c9.1 9.1 9.3 23.7.7 33.1L201.1 417c-4.7 4.7-10.9 7-17 7s-12.3-2.3-17-7c-9.4-9.4-9.4-24.6 0-33.9l127-127.1z"></path>
        </svg>
      </button>
    </div>
  );
}

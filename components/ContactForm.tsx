"use client";

import React from "react";

export default function ContactForm({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-3xl flex flex-col sm:flex-row">
        {/* Left side image – hidden on small screens */}
        <div className="hidden sm:flex w-1/2 bg-blue-100 items-center justify-center rounded-l-lg">
          <img
            src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/business-v2.webp"
            alt="Quote Request"
            className="w-full h-full object-cover rounded-l-lg"
          />
        </div>

        {/* Right side form */}
        <div
          id="scrollbar2"
          className="font-circular w-full sm:w-1/2 p-6 max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex justify-between items-center pb-2">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 leading-tight">
              Enquire Now
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-800 text-2xl"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6 6 18"></path>
                <path d="m6 6 12 12"></path>
              </svg>
            </button>
          </div>

          {/* Form */}
          <form className="space-y-4 mt-4 text-black">
            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              className="w-full px-4 py-3 text-sm border-b-2 border-neutral-200 focus:border-blue-500 outline-none"
            />
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              className="w-full px-4 py-2 text-sm border-b-2 border-neutral-300 focus:border-blue-500 outline-none"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Enter Phone Number"
              className="w-full px-4 py-2 text-sm border-b-2 border-neutral-300 focus:border-blue-500 outline-none"
            />
            <input
              type="text"
              name="company"
              placeholder="Enter Company Name"
              className="w-full px-4 py-2 text-sm border-b-2 border-neutral-300 focus:border-blue-500 outline-none"
            />
            <input
              type="text"
              name="candidates"
              placeholder="Enter No. of Candidates"
              className="w-full px-4 py-2 text-sm border-b-2 border-neutral-300 focus:border-blue-500 outline-none"
            />
            <input
              type="text"
              name="location"
              placeholder="Eg: Gurugram, Delhi, India"
              className="w-full px-4 py-2 text-sm border-b-2 border-neutral-300 focus:border-blue-500 outline-none"
            />

            <button
              type="submit"
              className="w-full px-4 py-2 bg-universal text-white rounded-lg"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

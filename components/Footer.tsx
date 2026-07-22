"use client";

import React from "react";


type HomeCardProps = {
  formFunction: (open: boolean) => void; // function that takes a boolean
};

export default function Footer({ formFunction }: HomeCardProps) {
  return (
    <footer className="mt-12 bg-[#1d1d1d] sm:bg-white sm:mt-24 py-10">
      <div className="max-w-[85rem] w-full px-[22px] sm:px-0 mx-auto">
        {/* Top Row: Logo + Social + CTA */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-700 pb-6">
          {/* Logo + Social */}
          <div>
            <img
              className="hidden sm:block"
              src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/logo.webp"
              alt="Accredian Logo"
              style={{ width: "9rem" }}
            />
            <img
              className="block sm:hidden"
              src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/logo/accredainnew.webp"
              alt="Accredian Logo Mobile"
              style={{ width: "9rem" }}
            />

            {/* Social Links */}
            <div className="flex gap-4 mt-4">
              <a
                href="https://facebook.com/accredianlearn"
                className="sm:text-gray-700 text-white hover:text-universal"
              >
                <i className="fab fa-facebook text-xl"></i>
              </a>
              <a
                href="https://www.linkedin.com/company/accredianedu/"
                className="sm:text-gray-700 text-white hover:text-universal"
              >
                <i className="fab fa-linkedin text-xl"></i>
              </a>
              <a
                href="https://twitter.com/accredianedu"
                className="sm:text-gray-700 text-white hover:text-universal"
              >
                <i className="fab fa-twitter text-xl"></i>
              </a>
              <a
                href="https://www.instagram.com/accredian_edu"
                className="sm:text-gray-700 text-white hover:text-universal"
              >
                <i className="fab fa-instagram text-xl"></i>
              </a>
              <a
                href="https://www.youtube.com/channel/UCE0L_4ADPU2iyKnDJ0xRzyA"
                className="sm:text-gray-700 text-white hover:text-universal"
              >
                <i className="fab fa-youtube text-xl"></i>
              </a>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-6 justify-center md:mt-0">
            <button className="p-2 sm:px-6 sm:py-2 bg-universal text-sm sm:text-lg text-white font-normal rounded-lg" onClick={()=>formFunction(true)}>
              Enquire Now
            </button>
            <p className="text-white sm:text-gray-700 text-sm mt-2">
              Speak with our Advisor
            </p>
          </div>
        </div>

        {/* Middle Row: Links + Contact */}
        <div className="grid grid-cols-1 md:grid-cols-2 pb-6 gap-8 mt-6 border-b border-gray-700">
          <div>
            <h3 className="font-normal sm:font-semibold text-lg text-white sm:text-black">
              Accredian
            </h3>
            <ul className="mt-2 text-white sm:text-gray-700 space-y-2">
              <li>
                <a href="https://accredian.com/About" className="hover:text-universal">
                  About
                </a>
              </li>
              <li>
                <a href="https://blog.accredian.com/" className="hover:text-universal">
                  Blog
                </a>
              </li>
              <li>
                <a href="https://accredian.com/whyaccredian" className="hover:text-universal">
                  Why Accredian
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-normal sm:font-semibold text-lg text-white sm:text-black">
              Contact Us
            </h3>
            <p className="text-gray-200 sm:text-gray-700 mt-2">
              Email us:{" "}
              <a href="mailto:enterprise@accredian.com" className="text-universal">
                enterprise@accredian.com
              </a>
            </p>
            <p className="text-white sm:text-gray-700 mt-2 max-w-lg">
              Office Address: 4th Floor, 250, Phase IV, Udyog Vihar, Sector 18,
              Gurugram, Haryana
            </p>
          </div>
        </div>

        {/* Bottom Row: Copyright */}
        <div className="flex justify-center items-center pt-3 text-center">
          <p className="text-white sm:text-gray-700">
            © 2026 Accredian A Brand of FullStack Education Pvt Ltd. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}

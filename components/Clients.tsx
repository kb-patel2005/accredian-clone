import React from "react";
import Marquee from "react-fast-marquee";

const logos = [
  "rel.png",
  "hcl.png",
  "ibm.png",
  "crif.png",
  "adp.svg",
  "bayer.svg",
];

export default function Clients() {
  return (
    <section id="clients" className="mt-32 sm:mt-28 xl:px-12 px-4 text-center scroll-mt-28">
      {/* Heading */}
      <div className="text-center mx-2">
        <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 leading-tight">
          Our Proven <span className="text-blue-500 font-bold">Partnerships</span>
        </h2>
        <p className="text-sm sm:text-lg text-gray-700 mt-3 m-auto">
          Successful Collaborations With the{" "}
          <span className="text-blue-500 font-bold">Industry’s Best</span>
        </p>
      </div>

      <div className="w-full flex justify-center items-center mt-6">
        <ul className="hidden lg:grid grid-cols-3 md:grid-cols-6 xl:grid-cols-6 gap-6 md:gap-8 xl:gap-12">
          {logos.map((logo, i) => (
            <li key={i} className="flex justify-center items-center sm:p-4">
              <img
                src={`https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/${logo}`}
                alt="client"
                className="object-contain w-14 h-14 sm:w-24 sm:h-24 md:w-24 md:h-24"
              />
            </li>
          ))}
        </ul>

        <div className="lg:hidden w-full mt-4">
          <Marquee gradient={false} speed={40}>
            {logos.map((logo, i) => (
              <div
                key={i}
                className="flex justify-center items-center px-8 shrink-0"
              >
                <img
                  src={`https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/${logo}`}
                  alt="client"
                  className="w-14 h-14 sm:w-20 sm:h-20 object-contain"
                />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
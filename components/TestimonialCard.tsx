"use client";

import React, { useState, useEffect } from "react";

type Testimonial = {
  id: number;
  logo: string;
  alt: string;
  text: string;
};

const SingleStepCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(1);

  const items: Testimonial[] = [
    {
      id: 1,
      logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/adp.svg",
      alt: "ADP",
      text: `"We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process."`,
    },
    {
      id: 2,
      logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/bayer.svg",
      alt: "Bayer",
      text: `"Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way."`,
    },
    {
      id: 3,
      logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/rel.png",
      alt: "Reliance",
      text: `"Choosing Accredian for the learning & development of our employees was a beneficial decision. The value derived from the course is immense & their support team is always there to help our employees."`,
    },
  ];

  // Detect screen size and set items per view
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(1); // mobile
      } else {
        setItemsPerView(2); // tablet/desktop
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const dotsCount = Math.ceil(items.length / itemsPerView);

  return (
    <section id="testimonials" className="scroll-mt-28 w-full max-w-[1200px] mx-auto px-4 py-8">
      {/* Heading */}
      <div className="text-center mx-2 my-24">
        <h2 className="text-4xl font-bold text-gray-900 leading-tight">
          Testimonials from{" "}
          <span className="text-universal font-bold">Our Partners</span>
        </h2>
        <p className="text-sm sm:text-lg mt-3 m-auto">
          What <span className="text-universal font-bold">Our Clients</span> Are
          Saying
        </p>
      </div>

      {/* Carousel */}
      <div className="overflow-hidden">
        <div
          className="flex gap-2 transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
          }}
        >
          {items.map((item) => (
            <div
              key={item.id}
              className={`flex-shrink-0 px-2 py-7 ${
                itemsPerView === 1 ? "w-full" : "w-1/2"
              }`}
            >
              <img src={item.logo} alt={item.alt} className="h-20 mb-8" />
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="flex justify-center mt-6 space-x-2">
        {Array.from({ length: dotsCount }).map((_, dotIndex) => (
          <button
            key={dotIndex}
            onClick={() => setCurrentIndex(dotIndex)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentIndex === dotIndex
                ? "bg-blue-600 scale-125"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
            aria-label={`Go to slide ${dotIndex + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default SingleStepCarousel;

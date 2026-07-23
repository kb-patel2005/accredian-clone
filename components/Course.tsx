"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

type CardItem = {
  id: number;
  url: string;
  heading: string;
  desc: string;
};

const items: CardItem[] = [
  {
    id: 1,
    url: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/project-management-v2.webp",
    heading: "Program Specific",
    desc: "Certificate, Executive, Post Graduate Certificate",
  },
  {
    id: 2,
    url: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/digital-transformation-v2.webp",
    heading: "Industry Specific",
    desc: "IT, Healthcare, Retail, Finance, Education, Manufacturing",
  },
  {
    id: 3,
    url: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/data-science-v2.webp",
    heading: "Topic Specific",
    desc: "Machine Learning, Design, Analytics, Cybersecurity, Cloud",
  },
  {
    id: 4,
    url: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/senior-management-v2.webp",
    heading: "Level Specific",
    desc: "Senior Leadership, Mid-Career Professionals, Freshers",
  },
];

function Card({ url, heading, desc }: CardItem) {
  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-300">
      <img src={url} alt={heading} className="w-full h-40 object-cover rounded-t-lg mb-4" />
      <h4 className="text-2xl font-semibold text-universal px-6 mb-4">{heading}</h4>
      <p className="text-gray-600 hidden sm:block mt-2 text-sm px-6 pb-6">{desc}</p>
    </div>
  );
}

export default function ResponsivePage() {
  return (
    <div className="w-full max-w-[1200px] mx-auto py-8 scroll-mt-28 mt-16">
      <div className="text-center mx-2 my-10">
        <h2 className="text-xl sm:text-4xl font-bold text-gray-900 leading-tight">
          Tailored {" "} <span className="text-blue-500 font-bold">Course Segmentation</span>
        </h2>
        <p className="text-sm sm:text-lg text-gray-700 mt-3 m-auto">
          Explore {" "}
          <span className="text-blue-500 font-bold"> Custom-fit Courses</span>
          {" "} Designed to Address Every Professional Focus
        </p>
      </div>

      {/* Mobile: Carousel with dots */}
      <div className="block sm:hidden mt-10">
        <Swiper
          spaceBetween={20}
          slidesPerView={1}
          pagination={{ clickable: true }}
          modules={[Pagination]}
          className="pb-10" // add padding-bottom so dots have space
        >
          {items.map((item) => (
            <SwiperSlide key={item.id}>
              <Card {...item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Tablet & Desktop: Grid */}
      <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item) => (
          <Card key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
}

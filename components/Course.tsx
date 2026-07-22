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
      <h4 className="text-2xl font-semibold text-universal px-6">{heading}</h4>
      <p className="text-gray-600 hidden sm:block mt-2 text-sm px-6 pb-6">{desc}</p>
    </div>
  );
}

export default function ResponsivePage() {
  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 py-8 scroll-mt-28">
      <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
        Responsive Cards Section
      </h2>

      {/* Mobile: Carousel with dots */}
      <div className="block sm:hidden">
        <Swiper
          spaceBetween={20}
          slidesPerView={1}
          pagination={{ clickable: true }}
          modules={[Pagination]}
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

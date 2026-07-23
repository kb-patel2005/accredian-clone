import React from 'react'

type HomeCardProps = {
  formFunction: (open: boolean) => void; // function that takes a boolean
};

function Services({ support }: { support: string }) {
  return (
    <div className="flex items-center">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-circle-check w-6 h-6 text-green-600"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10"></circle>
        <path d="m9 12 2 2 4-4"></path>
      </svg>
      <span className="ml-2 text-md font-normal">{support}</span>
    </div>
  )
}

export default function HomeCard({formFunction}:HomeCardProps) {
  return (
    <section id='home' className="flex flex-col-reverse lg:flex-row max-w-[1200px] mx-auto my-10 rounded-2xl shadow-2xl items-center justify-between gap-6 scroll-mt-28">
      
      <div className="w-full lg:w-2/3 px-12 py-6">
        <h1 className="text-2xl sm:text-[52px] font-bold text-gray-900 leading-tight">
          <div>
            Next-Gen <span className="text-indigo-600">Expertise</span>
          </div>
          <div>
            for Your <span className="text-indigo-600">Enterprise</span>
          </div>
        </h1>
        <h3 className="text-lg text-gray-600 mt-4 font-normal">
          Cultivate high-performance teams through expert learning.
        </h3>
        <div className="flex flex-wrap gap-3 my-6">
          <Services support="Tailored Solutions" />
          <Services support="Industry Insights" />
          <Services support="Expert Guidance" />
        </div>
        <button 
        onClick={()=>formFunction(true)}
        className="bg-blue-500 text-xl text-white px-6 py-2 mt-6 border border-black rounded-2xl">
          Enquiry now
        </button>
      </div>

      <div className="w-full sm:w-2/3 lg:w-1/2 flex justify-center lg:justify-end">
        <img
          src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/corporate-big-hero-v4.webp"
          alt="Hero Image"
          className="h-auto w-full"
        />
      </div>
    </section>

  )
}

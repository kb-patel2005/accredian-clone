import React from "react";
import { MonitorCheck, MonitorX, GraduationCap, Briefcase } from "lucide-react";

const data = [
  {
    icon: <MonitorCheck className="w-10 h-10 sm:w-14 sm:h-14 text-white mb-2" />,
    heading: "Tech Professionals",
    desc: "Enhance expertise, embrace tech, drive innovation.",
  },
  {
    icon: <MonitorX className="w-10 h-10 sm:w-14 sm:h-14 text-white mb-2" />,
    heading: "Non-Tech Professionals",
    desc: "Adapt digitally, collaborate in tech environments.",
  },
  {
    icon: <GraduationCap className="w-10 h-10 sm:w-14 sm:h-14 text-white mb-2" />,
    heading: "Emerging Professionals",
    desc: "Develop powerful skills for rapid career growth.",
  },
  {
    icon: <Briefcase className="w-10 h-10 sm:w-14 sm:h-14 text-white mb-2" />,
    heading: "Senior Professionals",
    desc: "Strengthen leadership, enhance strategic decisions.",
  },
];

function Cards({ icon, heading, desc }: { icon: React.ReactNode; heading: string; desc: string }) {
  return (
    <div className="flex gap-3 sm:gap-2 flex-row sm:flex-col sm:w-[300px] items-start p-4">
      {icon}
      <div>
        <h2 className="text-lg sm:text-xl font-semibold">{heading}</h2>
        <p className="text-sm">{desc}</p>
      </div>
    </div>
  );
}

export default function WhoJoin() {
  return (
    <section className="scroll-mt-28 w-full max-w-[1200px] mx-auto mt-12 sm:mt-28 p-10 sm:p-16  bg-universal sm:rounded-lg  bg-indigo-600 flex flex-wrap text-white justify-between">
      {/* Heading */}
      <div className="w-full sm:w-2/5">
        <h4 className="text-sm sm:text-xl font-medium">Who Should Join?</h4>
        <h1 className="text-xl sm:text-2xl leading-[39px] capitalize mt-2 font-semibold">
          Strategic Skill Enhancement
        </h1>
        <img
        src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/imagehuman.png"
        alt="human integigence"
        className="hidden sm:hidden md:block"/>
      </div>

      {/* Cards Grid */}
      <div className="flex flex-wrap w-full sm:w-3/5">
        {data.map((item, i) => (
          <Cards key={i} icon={item.icon} heading={item.heading} desc={item.desc} />
        ))}
      </div>
    </section>
  );
}

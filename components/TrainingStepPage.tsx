import React from "react";
import {
  ChartNoAxesCombined,
  Presentation,
  MonitorPlay,
} from "lucide-react";

type StepCardProps = {
  number: number;
  icon: React.ReactNode;
  heading: string;
  desc: string;
};

function StepCard({ number, icon, heading, desc }: StepCardProps) {
  return (
    <div id="howItWorks" className="relative bg-blue-50 border border-blue-300 rounded-xl shadow-lg p-4 sm:p-6 flex flex-col items-center text-center max-w-[18rem] w-full">
      {/* Left and Right vertical bars */}
      <div className="absolute left-[-4px] sm:left-[-8px] top-1/2 -translate-y-1/2 w-1  h-12 sm:h-24 bg-universal rounded-lg"></div>
      <div className="absolute right-[-4px] sm:right-[-8px] top-1/2 -translate-y-1/2 w-1  h-12 sm:h-24 bg-universal rounded-lg"></div>

      {/* Step number */}
      <div className="absolute left-[10px] top-6 -translate-y-1/2 w-6 h-6 border-blue-300 border-2 bg-white rounded-full flex justify-center items-center text-xs sm:text-sm font-bold">
        <p>{number}</p>
      </div>

      {/* Icon */}
      <div className="w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center bg-universal text-white bg-universal rounded-full shadow-md">
        {icon}
      </div>

      {/* Heading & Description */}
      <h3 className="text-md sm:text-lg font-semibold text-gray-900 mt-4">
        {heading}
      </h3>
      <p className="text-gray-600 hidden sm:block text-sm mt-2 max-w-[18rem]">
        {desc}
      </p>
    </div>
  );
}

export default function TrainingStepsPage() {
  const steps = [
    {
      number: 1,
      icon: <ChartNoAxesCombined className="w-6 h-6 sm:w-10  sm:h-10" />,
      heading: "Skill Gap Analysis",
      desc: "Assess team skill gaps and developmental needs.",
    },
    {
      number: 2,
      icon: <Presentation className="w-6 h-6 sm:w-10  sm:h-10" />,
      heading: "Customized Training Plan",
      desc: "Create a tailored roadmap addressing organizational goals.",
    },
    {
      number: 3,
      icon: <MonitorPlay className="w-6 h-6 sm:w-10  sm:h-10" />,
      heading: "Flexible Program Delivery",
      desc: "Deliver adaptable programs aligned with industry and organizational needs.",
    },
  ];

  return (
    <section id="howItWorks" className="flex flex-col items-center justify-center px-4 sm:px-6 lg:px-10 mt-12 sm:mt-28 scroll-mt-28">
      {/* Section Heading */}
      <div className="text-center mb-12">
        <h2 className="text-2xl sm:text-4xl font-bold text-gray-900">
          Training <span className="text-blue-500">Steps</span>
        </h2>
        <p className="text-sm sm:text-lg text-gray-700 mt-3">
          A structured approach to skill development and organizational growth.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="flex flex-wrap justify-center gap-8">
        {steps.map((step, i) => (
          <StepCard
            key={i}
            number={step.number}
            icon={step.icon}
            heading={step.heading}
            desc={step.desc}
          />
        ))}
      </div>
    </section>
  );
}

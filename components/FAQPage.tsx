"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";


type HomeCardProps = {
  formFunction: (open: boolean) => void; // function that takes a boolean
};

type FAQCategory = {
    category: string;
    questions: { q: string; a: string }[];
};

const faqData: FAQCategory[] = [
    {
        category: "About the Course",
        questions: [
            {
                q: "What type of corporate training?",
                a: "Accredian provides industry-specific, customizable training programs tailored to meet your organization's unique needs, covering domains like leadership, tech, data, and fintech."
            }, {
                q: "what  domain specializations are available?",
                a: "We offer expertise in various domains, including Leadership Development, Tech & Data, Fintech, Digital Business, Product Innovation, Operations Management, and Generative AI."
            }
        ],
    },
    {
        category: "About the Delivery",
        questions: [
            {
                q: "How do we get started with Accredian?",
                a: "Get started with Accredian by contacting us or requesting a quote on our website. Our team will guide you through the process—from skill gap analysis to a custom program tailored to your needs.",
            },{
                q:"who is instructor of this program?",
                a:"Our courses are delivered by industry leaders, experienced mentors, and domain experts with real-world insights."

            },{
                q:"what formats are the programs delivered in?",
                a:"Programs can be delivered in various formats, including online, offline, hybrid, and on-demand, based on your team's preferences and requirements."
            }
        ],
    },
    {
        category: "Miscellaneous",
        questions: [
            {
                q: "Is the training customizable for different industries?",
                a: "Yes, we tailor programs to fit industry-specific needs, ensuring relevance and impact for your teams.",
            },{
                q: "how do we started with accredian?",
                a: "Get started with Accredian by contacting us or requesting a quote on our website. Our team will guide you through the process—from skill gap analysis to a custom program tailored to your needs."
            }
        ],
    },
];

function AccordionItem({ q, a }: { q: string; a: string }) {
    const [open, setOpen] = useState(false);

    return (
        <div className="border rounded-lg shadow-sm mb-4">
            <button
                className="flex justify-between items-center w-full px-4 py-3 text-left font-semibold text-gray-900"
                onClick={() => setOpen(!open)}
            >
                {q}
                <ChevronDown
                    className={`w-5 h-5 transition-transform ${open ? "rotate-180" : ""}`}
                />
            </button>
            {open && <div className="px-4 pb-4 text-gray-700 text-sm">{a}</div>}
        </div>
    );
}

export default function FAQPage({ formFunction }: HomeCardProps) {
    const [activeCategory, setActiveCategory] = useState("Miscellaneous");

    return (
        <section
            id="faqs"
            className="w-full flex justify-center mt-16 md:py-12 xl:px-12 px-4 scroll-mt-28"
        >
            <div className="w-full max-w-[85rem]">
                {/* Heading */}
                <h2 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight">
                    Frequently Asked <span className="text-universal">Questions</span>
                </h2>

                {/* Layout */}
                <div className="flex gap-6 mt-8 md:mt-12 flex-col md:flex-row">
                    {/* Sidebar Categories */}
                    <div className="w-full md:flex-[0.3] relative">
                        <div className="flex md:flex-col gap-4 overflow-x-auto no-scrollbar py-2">
                            {faqData.map((cat) => (
                                <div
                                    key={cat.category}
                                    className={`px-4 py-4 rounded-md border-2 cursor-pointer text-center min-w-[200px] ${activeCategory === cat.category
                                        ? "bg-white border-universal text-universal font-bold shadow-md"
                                        : "border-neutral-300 text-neutral-500"
                                        }`}
                                    onClick={() => setActiveCategory(cat.category)}
                                >
                                    <h1 className="text-sm lg:text-lg font-semibold whitespace-nowrap">
                                        {cat.category}
                                    </h1>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* FAQ Content */}
                    <div className="w-full md:flex-[0.7] md:px-4">
                        {faqData
                            .find((cat) => cat.category === activeCategory)
                            ?.questions.map((item, i) => (
                                <AccordionItem key={i} q={item.q} a={item.a} />
                            ))}
                    </div>
                </div>

                {/* CTA */}
                <div className="flex justify-center mt-6">
                    <button className="px-6 py-3 bg-universal text-white font-semibold rounded-lg shadow-md transition duration-300 hover:scale-105" onClick={()=>formFunction(true)}>
                        Enquire Now
                    </button>
                </div>
            </div>
        </section>
    );
}

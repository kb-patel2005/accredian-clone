"use client";

import React, { useState } from "react";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeLink, setActiveLink] = useState("#home");

    const links = [
        { href: "#home", label: "Home" },
        { href: "#stats", label: "Stats" },
        { href: "#clients", label: "Clients" },
        { href: "#accredianEdge", label: "Accredian Edge" },
        { href: "#cat", label: "CAT" },
        { href: "#howItWorks", label: "How It Works" },
        { href: "#faqs", label: "FAQs" },
        { href: "#testimonials", label: "Testimonials" },
    ];

    return (
        <div className="w-full flex justify-center">
            <div className="w-full">
                <nav className="fixed top-0 w-full z-50 bg-white shadow-md py-6 px-6 lg:px-14">
                    <div className="max-w-[85rem] mx-auto flex justify-between items-center">

                        <a href="#home">
                            <img
                                src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/logo.webp"
                                alt="logo"
                                className="w-[124px] h-[32px]"
                            />
                        </a>

                        <ul className="hidden lg:flex justify-end items-center flex-1 space-x-8">
                            {links.map((link, i) => (
                                <li
                                    key={i}
                                    className={`text-[16px] font-circular font-normal cursor-pointer ${activeLink === link.href
                                            ? "text-universal font-semibold border-b-[3px] border-universal"
                                            : "text-black"
                                        }`}
                                >
                                    <a href={link.href} onClick={() => setActiveLink(link.href)}>
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>

                        {/* Mobile/Tablet Hamburger (shown until lg) */}
                        <div className="lg:hidden flex items-center relative">
                            <button
                                onClick={() => setMenuOpen(!menuOpen)}
                                className="w-8 h-8 text-black cursor-pointer"
                            >
                                {!menuOpen ? (
                                    <svg
                                        stroke="currentColor"
                                        fill="none"
                                        strokeWidth="2"
                                        viewBox="0 0 24 24"
                                        className="w-8 h-8"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M4 6h16M4 12h16m-7 6h7"
                                        />
                                    </svg>
                                ) : (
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
                                        className="lucide lucide-x"
                                    >
                                        <path d="M18 6L6 18"></path>
                                        <path d="M6 6l12 12"></path>
                                    </svg>
                                )}
                            </button>

                            {/* Mobile Dropdown */}
                            {menuOpen && (
                                <div className="absolute top-[70px] right-5 w-56 bg-white shadow-lg p-6 rounded-xl">
                                    <ul className="flex flex-col space-y-4">
                                        {links.map((link, i) => (
                                            <li
                                                key={i}
                                                className="text-[16px] font-circular text-black cursor-pointer"
                                            >
                                                <a
                                                    href={link.href}
                                                    onClick={() => {
                                                        setActiveLink(link.href);
                                                        setMenuOpen(false);
                                                    }}
                                                    className={`${activeLink === link.href
                                                            ? "text-universal font-semibold border-b-[2px] border-universal"
                                                            : "text-black"
                                                        }`}
                                                >
                                                    {link.label}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </nav>
            </div>
        </div>
    );
}

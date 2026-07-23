"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HomeCard from "@/components/HomeCard";
import OurTrackSection from "@/components/OurTrackSection";
import Clients from "@/components/Clients";
import Edge from "@/components/Edge";
import Expertise from "@/components/Expertise";
import Course from "@/components/Course";
import WhoJoin from "@/components/WhoJoin";
import CatFrameWork from "@/components/CatFrameWork";
import TrainingStepsPage from "@/components/TrainingStepPage";
import FAQPage from "@/components/FAQPage";
import TestimonialCard from "@/components/TestimonialCard";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

export default function Application() {
  const [open, setOpen] = useState(false);
  const closeForm = () => setOpen(false);

  return (
    <>
      <Navbar />
      <div className="mt-28">
        <HomeCard formFunction={setOpen} />
        <OurTrackSection />
        <Clients />
        <Edge />
        <Expertise />
        <Course />
        <WhoJoin />
        <CatFrameWork />
        <TrainingStepsPage />
        <FAQPage formFunction={setOpen} />
        <TestimonialCard />
        <CTASection formFunction={setOpen} />
        <Footer formFunction={setOpen} />
        {open && <ContactForm onClose={closeForm} />}
      </div>
    </>
  );
}

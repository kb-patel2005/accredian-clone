import Application from "@/components/Application";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accredian Clone | Krish Patel",
  description:
    "Accredian provides industry-specific, customizable training programs tailored to meet your organization's unique needs, covering domains like leadership, tech, data, and fintech.",
  openGraph: {
    title: "Accredian Clone | Krish Patel",
    description:
      "Accredian provides industry-specific, customizable training programs tailored to meet your organization's unique needs, covering domains like leadership, tech, data, and fintech.",
    url: "https://your-vercel-link.vercel.app",
    images: ["https://your-vercel-link.vercel.app/preview.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Accredian Clone | Krish Patel",
    description:
      "Accredian provides industry-specific, customizable training programs tailored to meet your organization's unique needs, covering domains like leadership, tech, data, and fintech.",
    images: ["https://your-vercel-link.vercel.app/preview.png"],
  },
  alternates: {
    canonical: "https://your-vercel-link.vercel.app",
  },
};

export default function Page() {
  return <Application/>
}

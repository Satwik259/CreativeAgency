import { useState } from "react";

import hero from "../../images/hero.jpg";
import seoHero from "../../images/service_seo_hero.jpg";
import contentHero from "../../images/service_content_hero.jpg";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function About() {
  const slides = [hero, seoHero, contentHero];

  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-[#F4F8FF] min-h-screen">
      <div className="max-w-7xl mx-auto p-6">

        <div className="relative mb-8">

          <img
            src={slides[current]}
            className="w-full  transition-all duration-500"
          />

          <button
            onClick={prevSlide}
            className="absolute left-16 top-1/2 -translate-y-1/2  px-3 py-2 "
          >
                        <ChevronLeft className="w-10 h-10 text-[#101935] hover:scale-110 transition" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-16 top-1/2 -translate-y-1/2  px-3 py-2 "
          >
            <ChevronRight className="w-10 h-10 text-[#101935] hover:scale-110 transition" />
          </button>
        </div>

        <h2 className="text-3xl font-bold mb-4 text-[#101935]">
          About Our Creative Agency
        </h2>

        <h4 className="text-xl font-semibold">Who We Are</h4>
        <p className="mb-6">
         We are a passionate team of designers, developers, and marketers committed to building creative digital experiences. Our mission is to help businesses stand out with cutting-edge design and innovative marketing strategies.
        </p>

        <h4 className="text-xl font-semibold">What We Do</h4>
        <p>
         From branding and web design to social media management and SEO, we offer a full range of services tailored to your business needs. We believe in delivering measurable results through collaboration and creativity.
        </p>

      </div>
    </div>
  );
}

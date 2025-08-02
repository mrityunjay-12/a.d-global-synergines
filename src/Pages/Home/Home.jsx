import React from "react";
import HeroSection from "../../Component/HeroSection";
import artImage from "../../assets/art-detail.jpg";
import PillarsSection from "./PillarsSection";
import LuxuryPropertiesSlider from "./LuxuryPropertiesSlider";
import ParallaxSection from "./ParallaxSection";

export default function Home() {
  return (
    <>
      <HeroSection />

      {/* Art of the Detail Section */}
      <section
        className="bg-white py-16"
        data-aos="fade-up" //
        data-aos-delay="200"
        data-aos-once="true"
      >
        <div className=" flex flex-col md:flex-row items-center justify-between px-6 md:px-20">
          {/* LEFT TEXT SECTION */}
          <div className="md:w-1/2 space-y-6 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl md:text-3xl  leading-tight">
              ABOUT US
            </h3>

            <p className="text-gray-700 text-base leading-relaxed">
              At A. D. Global Synergies Private Limited, we pride ourselves on
              our uncompromising standards. Our focus on product distinction,
              unique propositions for our clients are a part of our legacy
              spanning two decades. So while others may consider minor details
              to be minor, we understand how these little aspects come together
              to create an extraordinary living experience. As an innovation
              based company, we set trends in researchintensive areas. Our
              products and services are designed to benefit people and improve
              the quality of life. At the same time,
            </p>

            <button className="px-6 py-3 border border-black rounded-full uppercase text-sm font-semibold tracking-wider hover:bg-black hover:text-white transition">
              Discover More
            </button>
          </div>

          {/* RIGHT IMAGE SECTION */}
          <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
            <img
              src={artImage}
              alt="Art of the Detail"
              className="w-full md:w-[100%] object-cover"
            />
          </div>
        </div>
      </section>

      <PillarsSection />
      <ParallaxSection />
      <LuxuryPropertiesSlider />
    </>
  );
}

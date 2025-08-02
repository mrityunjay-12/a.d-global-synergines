import React from "react";
import heroDesktop from "../assets/Homepage desk Banner.webp";
import heroMobile from "../assets/Homepage mob Banner.webp"; // Add your mobile image

export default function HeroSection() {
  const handleScroll = () => {
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
  };

  return (
    <section className="relative w-full h-screen">
      {/* Desktop Image */}
      <img
        src={heroDesktop}
        alt="Sobha Building Desktop"
        className="absolute inset-0 w-full h-full object-cover hidden md:block"
      />
      {/* Mobile Image */}
      <img
        src={heroMobile}
        alt="Sobha Building Mobile"
        className="absolute inset-0 w-full h-full object-cover block md:hidden"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0  bg-opacity-30" />

      {/* Explore Button */}
      <div className="absolute bottom-10 w-full flex justify-center">
        <button
          onClick={handleScroll}
          className="text-center text-white space-y-2 hover:scale-105 transition-transform duration-300"
        >
          <p className="text-lg tracking-wide">EXPLORE</p>
          <span className="block text-2xl animate-bounce">↓</span>
        </button>
      </div>
    </section>
  );
}

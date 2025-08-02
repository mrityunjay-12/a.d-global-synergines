import React from "react";
import backgroundImg from "../../assets/Property Banner.webp"; // Replace with your image

export default function ParallaxSection() {
  return (
    <section
      className="relative w-full h-[600px] md:h-[600px] bg-fixed bg-center bg-cover flex items-center justify-center text-center px-4"
      style={{ backgroundImage: `url(${backgroundImg})` }}
    >
      {/* Overlay for dark effect */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl text-white">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4">
          ELASTO Multiseal - Rubberised Liquid Membrane
        </h2>
        <p className="text-sm md:text-base leading-relaxed">
          Discover Elasto Multiseal, the versatile waterproofing solution with a
          remarkable 1100% elongation capability. It offers superior
          waterproofing, corrosion resistance, and chemical durability. Perfect
          for concrete, metal, wood, stone, tiles, metal roofing sheets, and
          plastic sheets. Exceptional UV resistance and ability to withstand
          extreme temperatures, providing lasting protection for various
          structures. High solids content — 65%. King of Liquid Rubber
          Waterproofing.
        </p>
      </div>
    </section>
  );
}

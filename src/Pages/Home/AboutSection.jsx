import React from "react";
import artImage from "../assets/art-detail.webp"; // Add your image

export default function ArtDetailSection() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-16 bg-white">
      {/* LEFT TEXT SECTION */}
      <div className="md:w-1/2 space-y-6 text-center md:text-left">
        {/* Heading */}
        <h2 className="text-4xl font-semibold leading-tight">
          ART <span className="italic font-light">of</span> <br />
          THE DETAIL
        </h2>

        {/* Description */}
        <p className="text-gray-700 text-base leading-relaxed">
          At Sobha Realty, we understand that true excellence lies in the
          meticulous attention to detail and the artistry of craftsmanship.
          Guided by a commitment to perfection, we believe in crafting not just
          homes but immersive experiences where every nuance is thoughtfully
          considered.
        </p>

        {/* Button */}
        <button className="px-6 py-3 border border-black rounded-full uppercase text-sm font-semibold tracking-wider hover:bg-black hover:text-white transition">
          Discover More
        </button>
      </div>

      {/* RIGHT IMAGE SECTION */}
      <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
        <img
          src={artImage}
          alt="Art of the Detail"
          className="w-full md:w-[80%] object-cover"
        />
      </div>
    </section>
  );
}

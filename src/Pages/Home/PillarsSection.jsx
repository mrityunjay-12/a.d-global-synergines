import React from "react";
import imgCraftsmanship from "../../assets/pillars/pillar1.webp";
import imgDesign from "../../assets/pillars/pillar2.webp";
import imgSignature from "../../assets/pillars/pillar3.webp";

// Import Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function PillarsSection() {
  const pillars = [
    {
      image: imgDesign,
      title: "Power Generation and Clean Energy Resources",
      description:
        "At Sobha, home design is not just a structure; it’s a beautiful piece of art. Homes that are spacious with well-utilised spaces. The design is carefully considered and subjected to severe quality inspections. We consider every stage of construction to ensure a thoughtful design.",
    },
    {
      image: imgSignature,
      title:
        "Solution For Waterproofing Repairs and Rehabilitation of Structures",
      description:
        "At Sobha, we are involved in every stage of the process, from material sourcing to building homes. Every home built by us is subjected to a material quality inspection. All items used in construction are manufactured by us, ensuring complete control over quality.",
    },
    {
      image: imgCraftsmanship,
      title: "Wall and Floor Profiling and Maintenance Services",
      description:
        "When building a house, attention to detail is essential. Sobha recognises this and pays attention to every detail, whether it’s the quality of materials, textures, finishes, or fittings. Our true craftsmanship creates a harmonious living environment.",
    },
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto text-center">
        {/* Heading */}
        <h2 className="text-xl sm:text-2xl md:text-3xl tracking-wide leading-tight uppercase mb-16 relative flex items-center justify-center">
          <span className="border-t border-gray-300 w-12 mr-3 hidden md:inline-block"></span>
          From Concept to Completion: Defining Our Pillars
          <span className="border-t border-gray-300 w-12 ml-3 hidden md:inline-block"></span>
        </h2>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-3 gap-12 md:gap-8">
          {pillars.map((pillar, index) => (
            <div
              key={index}
              className={`flex flex-col items-start relative group 
                ${index === 1 ? "md:mt-16" : ""}`} // Middle card moves down
            >
              {/* Image */}
              <img
                src={pillar.image}
                alt={pillar.title}
                className="w-full h-[420px] object-cover shadow-md transition-transform duration-500 group-hover:scale-[1.02]"
              />

              {/* Title */}
              <h3 className="mt-6 text-2xl text-start font-serif font-medium text-gray-900">
                {pillar.title}
              </h3>

              {/* Description */}
              <p className="mt-4 text-base text-start text-gray-700 leading-relaxed px-1">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile Slider */}
        <div className="md:hidden px-4 sm:px-6">
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            spaceBetween={20}
            slidesPerView={1}
            loop={true}
          >
            {pillars.map((pillar, index) => (
              <SwiperSlide key={index}>
                <div className="flex flex-col items-start bg-white shadow-md rounded-lg overflow-hidden">
                  {/* Image */}
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="w-full h-[250px] sm:h-[300px] md:h-[350px] object-cover"
                  />
                  {/* Content */}
                  <div className="p-4 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-serif font-medium text-gray-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-gray-700 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import property1 from "../../assets/Homepage New Launch Banner Desk.jpg.webp";
import property2 from "../../assets/Homepage-New-Launch-Banner-1.jpg.webp";
import property3 from "../../assets/Property Banner.webp";
import property4 from "../../assets/Homepage-New-Launch-Banner-2.jpg.webp";

export default function LuxuryPropertiesSlider() {
  const properties = [property1, property2, property3, property4];

  return (
    <section
      className="bg-white py-0 mt-10"
      data-aos="fade-up" //
      data-aos-delay="200"
      data-aos-once="true"
    >
      {/* Heading */}
      <h2
        className="text-xl sm:text-2xl md:text-3xl tracking-wide uppercase mb-10 md:mb-16 
        relative flex items-center justify-center px-4 text-center"
        data-aos="fade-down"
        data-aos-delay="100"
      >
        Explore Our Luxury Properties in the UAE
      </h2>

      {/* Full-width Slider */}
      <Swiper
        modules={[Navigation, Autoplay]}
        navigation={true}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop={true}
        spaceBetween={0}
        slidesPerView={1}
        className="w-screen"
      >
        {properties.map((image, index) => (
          <SwiperSlide key={index}>
            <img
              src={image}
              alt={`Property ${index + 1}`}
              className="w-screen h-[250px] sm:h-[400px] md:h-[550px] lg:h-[650px] object-cover"
              data-aos="zoom-in"
              data-aos-delay={index * 100}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

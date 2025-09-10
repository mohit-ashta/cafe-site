import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import Image from "next/image";
import { Slide } from "../../slide";

export const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slidesData = [
    {
      id: 1,
      title: "Experience the Art of Coffee",
    },
    {
      id: 2,
      title: "Discover our passion for the perfect brew",
    },
    {
      id: 3,
      title: "Explore Our Coffee",
    },
    {
      id: 4,
      title: "The Journey from Bean to Cup",
    },
  ];
  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slidesData.length);
    }, 5000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <>
      <div className="dm_slider fade-slider-container">
        {slidesData?.map((slide, index) => (
          <div
            key={index}
            className={`slide ${index === currentSlide ? "active" : ""}`}
          >
            <Slide id={slide.id} title={slide.title} />
          </div>
        ))}
      </div>
    </>
  );
};

import { ChevronLeft, ChevronRight, Dot } from "lucide-react";
import React, { useState } from "react";

const Imageslides = () => {
  const slides = [
    {
      url: "https://www.ilounge.com/wp-content/uploads/2024/10/4-Key-Gadgets-Revolutionizing-Landscape-Design-in-2024.jpg",
    },
    {
      url: "https://static.vecteezy.com/system/resources/thumbnails/056/654/427/small/mockup-showcases-collection-of-tech-gadgets-designed-in-isometric-view-featuring-stylish-headphones-sleek-power-bank-and-modern-smartphone-all-ready-for-branding-and-customization-photo.jpeg",
    },
    {
      url: "https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2FkZ2V0fGVufDB8fDB8fHww",
    },
    {
      url: "https://static.vecteezy.com/system/resources/thumbnails/072/260/528/small/flat-lay-of-tech-gadgets-on-aquatic-background-color-photo.jpg",
    },
  ];

  const [currentIndex, setcurrentIndex] = useState(3);

  const prevSlide = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? slides.length - 1 : currentIndex - 1;
    setcurrentIndex(newIndex);
  };

  const nextSlide = () => {
    const isLastSlide = currentIndex === slides.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setcurrentIndex(newIndex);
  };

  const goToSlide = (slideIndex) => {
    setcurrentIndex(slideIndex);
  };

  return (
    <div className="max-w-[1400px] h-[780px] w-full m-auto pt-16 px-4 relative ">
      <div
        style={{ backgroundImage: `url(${slides[currentIndex].url})` }}
        className="w-full h-[50%] rounded-2xl bg-center bg-cover duration-500"
      ></div>
      {/*  Left Arrow  */}
      <div className=" absolute top-[25%] -left-0.5 text-2xl rounded-full p-2 bg-black/20 text-white cursor-pointer">
        <ChevronLeft size={50} onClick={prevSlide} />
      </div>
      {/* Right Arrow */}
      <div className="absolute top-[25%]  -right-0.5 text-2xl rounded-full p-2 bg-black/20 text-white cursor-pointer">
        <ChevronRight size={50} onClick={nextSlide} />
      </div>
      <div>
        <img
          className="absolute top-[25%] left-25 text-2xl p-2  text-white cursor-pointer"
          src="/public/images/Group 18.png"
        />
      </div>
      <div className="flex top-4 ml-22 py-2 translate-y-[-140%] ">
        {slides.map((slide, slideIndex) => (
          <div
            key={slideIndex}
            onClick={() => goToSlide(slideIndex)}
            className="text-2xl text-white cursor-pointer"
          >
            <Dot />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Imageslides;

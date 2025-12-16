import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function SimpleSlider() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 3,
  };
  return (
    <div className="slider-container">
      <Slider {...settings}>
        <div>
          <img src="/public/images/Group 50.png" />
        </div>
        <div>
          <img src="/public/images/Group 51.png" />
        </div>
        <div>
          <img src="/public/images/Group 52.png" />
        </div>
        <div>
          <img src="/public/images/Group 51.png" />
        </div>
        <div>
          <img src="/public/images/Group 50.png" />
        </div>
        <div>
          <img src="/public/images/Group 51.png" />
        </div>
        <div>
          <img src="/public/images/Group 51.png" />
        </div>
        <div>
          <img src="/public/images/Group 51.png" />
        </div>
        <div>
          <img src="/public/images/Group 51.png" />
        </div>
        <div>
          <img src="/public/images/Group 51.png" />
        </div>
        <div>
          <img src="/public/images/Group 51.png" />
        </div>
        <div>
          <img src="/public/images/Group 51.png" />
        </div>
        <div>
          <img src="/public/images/Group 51.png" />
        </div>
        <div>
          <img src="/public/images/Group 51.png" />
        </div>
        <div>
          <img src="/public/images/Group 51.png" />
        </div>
      </Slider>
    </div>
  );
}

export default SimpleSlider;

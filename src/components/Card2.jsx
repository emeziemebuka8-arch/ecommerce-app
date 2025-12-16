import React from "react";

const cardData1 = [
  {
    image: "/public/images/image 3.png",
    title: "Mobile",
  },
  {
    image: "/public/images/image 3 (3).png",
    title: "Cosmetics",
  },
  {
    image: "/public/images/image 3 (2).png",
    title: "Electronics",
  },
  {
    image: "/public/images/image 3 (1).png",
    title: "Furniture",
  },
  {
    image: "/public/images/image 3 (1).png",
    title: "Galaxy A54",
  },
  {
    image: "/public/images/image 3 (2).png",
    title: "Galaxy Z Fold",
  },

  {
    image: "/public/images/image 3 (2).png",
    title: "Galaxy Z Fold",
  },
  {
    image: "/public/images/image 3 (2).png",
    title: "Galaxy Z Fold",
  },
];

const CardForMapping1 = ({ title, image }) => {
  return (
    <>
      <div className="text-center">
        <div
          className="flex flex-col border items-center justify-center 
           w-38 h-38 bg-gray-100 border-gray-300 rounded-full
          hover:border hover:border-blue-400 hover:shadow-2xl duration-500
        "
        >
          <img src={image} className="w-12 flex self-center " />
        </div>
        <div>
          <p>{title}</p>
        </div>
      </div>
    </>
  );
};

const Card2 = () => {
  return (
    <div className="flex gap-4 flex-wrap">
      {cardData1.map((item, index) => (
        <CardForMapping1 key={index} image={item.image} title={item.title} />
      ))}
    </div>
  );
};

export default Card2;

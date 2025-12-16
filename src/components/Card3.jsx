import React from "react";

const cardData1 = [
  {
    image: "/public/images/41624-7-groceries-hd-download-hd-png 1.png",
    title: "Daily Essentials",
    offer: "UP to 50% OFF",
  },
  {
    image: "/public/images/54018-9-grocery-free-hq-image 2.png",
    title: "Vegetables",
    offer: "UP to 50% OFF",
  },
  {
    image: "/public/images/pngegg 1.png",
    title: "Fruits",
    offer: "UP to 50% OFF",
  },
  {
    image: "/public/images/23410-4-strawberry-photo 1.png",
    title: "Strawberry",
    offer: "UP to 50% OFF",
  },
  {
    image: "/public/images/22136-3-mango-fruit 1.png",
    title: "Mango",
    offer: "UP to 50% OFF",
  },
  {
    image: "/public/images/35763-7-cherry-fruit-file 1.png",
    title: "Cherry",
    offer: "UP to 50% OFF",
  },

  // {
  //   image: "/public/images/image 3 (2).png",
  //   title: "Galaxy Z Fold",
  // },
  // {
  //   image: "/public/images/image 3 (2).png",
  //   title: "Galaxy Z Fold",
  // },
];

const CardForMapping1 = ({ title, image, offer }) => {
  return (
    <>
      <div className="text-center flex flex-col ">
        <div
          className="flex flex-col items-center justify-center mb-2
           border w-54 h-38 bg-gray-100 border-gray-300 rounded-2xl  
          hover:border hover:border-blue-400 hover:shadow-2xl duration-500 
        "
        >
          <img src={image} className="w-25 flex  items-center justify-center" />
        </div>
        {/* <div className="flex self-center ml-8 text-sm mt-5"> */}
        <p className="text-[12px]">{title}</p>
        <p className="font-semibold">{offer}</p>
        {/* </div> */}
      </div>
    </>
  );
};

const Card3 = () => {
  return (
    <div className="flex gap-4 flex-wrap">
      {cardData1.map((item, index) => (
        <CardForMapping1
          key={index}
          image={item.image}
          title={item.title}
          offer={item.offer}
        />
      ))}
    </div>
  );
};

export default Card3;

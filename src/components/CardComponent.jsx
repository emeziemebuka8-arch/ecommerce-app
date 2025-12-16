import React from "react";

const cardData = [
  {
    image: "/public/images/image 3.png",
    title: "Galaxy S22 Ultra",
    desc1: "128GB Storage",
    desc2: "108MP Camera",
    p_off: 50,
    price: 59383.93,
  },
  {
    image: "/public/images/image 3 (1).png",
    title: "Galaxy A54",
    desc1: "5000mAh Battery",
    desc2: "Super AMOLED",
    p_off: 30,
    price: 59383.93,
  },
  {
    image: "/public/images/image 3 (2).png",
    title: "Galaxy Z Fold",
    desc1: "Foldable Display",
    desc2: "12GB RAM",
    p_off: 20,
    price: 59383.93,
  },
  {
    image: "/public/images/image 3.png",
    title: "Galaxy S22 Ultra",
    desc1: "128GB Storage",
    desc2: "108MP Camera",
    p_off: 10,
    price: 59383.93,
  },
  {
    image: "/public/images/image 3 (1).png",
    title: "Galaxy A54",
    desc1: "5000mAh Battery",
    desc2: "Super AMOLED",
    p_off: 5,
    price: 59383.93,
  },
  {
    image: "/public/images/image 3 (2).png",
    title: "Galaxy Z Fold",
    desc1: "Foldable Display",
    desc2: "12GB RAM",
    p_off: 40,
    price: 59383.93,
  },
];

const CardForMapping = ({ title, image, desc1, desc2, p_off, price }) => {
  return (
    <>
      <div className="flex flex-col border border-gray-300 w-50 h-65 override hover:shadow-2xl duration-500 hover:border-blue-400 border border-blue-400 bg-gray-300 rounded-2xl ml-4 translate-y-[-110%]">
        <div className="flex">
          <img
            src={image}
            alt="Product"
            className="w-34 h-34 object-contain flex align-center ml-2.5 mb-2.5 mt-3"
          />

          <div
            className="bg-blue-500 w-15 h-16 flex flex-col self-center-safe rounded-tr-2xl rounded-bl-2xl -translate-y-12
          text-center text-white leading-tight p-2
          "
          >
            {" "}
            <p>{p_off}%</p>
            <p>OFF</p>
          </div>
        </div>
        <div className="bg-white p-3.5 mb-0.5 rounded-b-2xl">
          <h2 className="text-[12px] font-bold text-black">{title}</h2>
          <p className="text-[12px] font-bold text-black">{desc1}</p>
          <div className="h-0.5 bg-gray-300 my-2 opacity-30"></div>
          <p className="text-[12px] font-bold text-black mt-1 line-through">
            {price.toLocaleString("en-NG", {
              style: "currency",
              currency: "NGN",
            })}
          </p>
        </div>
      </div>
    </>
  );
};

const CardComponent = () => {
  return (
    <div className="flex gap-4 flex-wrap">
      {cardData.map((item, index) => (
        <CardForMapping
          key={index}
          image={item.image}
          title={item.title}
          desc1={item.desc1}
          desc2={item.desc2}
          p_off={item.p_off}
          price={item.price}
        />
      ))}
    </div>
  );
};

export default CardComponent;

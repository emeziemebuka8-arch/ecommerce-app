import React from "react";
const fruits = [
  "Staples",
  "Beverages",
  "Personal Care",
  "Home Care",
  "Baby Care",
  "Vegetables & Fruits",
  "Snacks & Foods",
  "Dairy & Bakery",
];
const Card4 = () => {
  return (
    <>
      <div className="relative bg-blue-600 w-full h-144 flex justify-between p-15">
        <div className="flex flex-1">
          <div>
            <img src="/public/images/MegaMart (1).png " className="mb-15" />
            <h1 className="text-white text-[20px] font-semibold mb-7.5">
              Contact Us
            </h1>
            <div className="flex gap-5 mb-7.5">
              <div>
                <img src="/public/images/ant-design_whats-app-outlined.png" />
              </div>
              <div className="text-white text-[12px]">
                <p>Whats App</p>
                <p>+1 202 - 918 - 2132</p>
              </div>
            </div>

            <div className="flex gap-5">
              <div>
                <img src="/public/images/Call.png" />
              </div>
              <div className="text-white text-[12px] ">
                <p>Call Us</p>
                <p>+1 202 - 918 - 2132</p>
              </div>
            </div>
            <h1 className="text-white text-[20px] font-semibold mt-7.5">
              Download App
            </h1>
            <img src="/public/images/Group 200.png" className="mt-5" />
          </div>
        </div>

        <div className="flex flex-2 gap-35">
          <div className="flex flex-col ">
            <div className="text-white text text-[20px] mb-15">
              <h1>Most Popular Categories</h1>
            </div>
            <div className="h-0.5 bg-white w-55 -translate-y-14"></div>
            <div className="">
              <ul className="list-disc pl-6">
                {fruits.map((fruit, index) => (
                  <li key={index} className="text-white pb-4">
                    {fruit}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <div className="flex flex-col ">
              <div className="text-white text text-[20px] mb-15">
                <h1>Most Popular Categories</h1>
              </div>
              <div className="h-0.5 bg-white w-55 -translate-y-14"></div>
              <div className="">
                <ul className="list-disc pl-6">
                  {fruits.map((fruit, index) => (
                    <li key={index} className="text-white pb-4">
                      {fruit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div
          className="absolute bg-blue-600 w-90 h-91 rounded-bl-full border border-blue-500  top-0 right-0
          "
        ></div>

        <div
          className="absolute bg-blue-500 w-85 h-86 rounded-bl-full  top-0 right-0
          "
        ></div>
      </div>
    </>
  );
};

export default Card4;

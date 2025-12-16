import { ChevronRight } from "lucide-react";
import React from "react";

const Nextcard2 = () => {
  return (
    <div className="flex flex-col">
      <div className="flex justify-between font-semibold">
        <h1>
          Top <span className="text-blue-700">Electronics Brands</span>
        </h1>
        <div className="flex">
          <h1>View All</h1>
          <ChevronRight size={20} className="flex self-center" />
        </div>
      </div>
      <div className="h-0.5 w-41 bg-blue-600"></div>
      <div className="h-0.5 opacity-50  bg-gray-300"></div>
    </div>
  );
};

export default Nextcard2;

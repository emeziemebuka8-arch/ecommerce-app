import { ChevronRight, Search, ShoppingCart, User } from "lucide-react";
import React from "react";
import SelectDropdown from "./components/SelectDropdown";
import Imageslides from "./components/Imageslides";
import CardComponent from "./components/CardComponent";
import Nextcard from "./components/Nextcard";
import Card2 from "./components/Card2";
import SimpleSlider from "./components/SimpleSlider";
import Nextcard2 from "./components/Nextcard2";
import Card3 from "./components/Card3";
import Nextcard3 from "./components/Nextcard3";
import Card4 from "./components/Card4";

function App() {
  return (
    <>
      <div className="p-15 flex flex-col">
        <div className="flex  justify-between">
          <div className="flex flex-2">
            <img className="" src="/public/images/Group 2.png" />
            <h1 className="flex self-center ml-3 text-2xl text-blue-400">
              MegaMart
            </h1>
          </div>
          <div className="flex flex-2 relative">
            <input
              type="search"
              placeholder="Search essentials, groceries and more... "
              className="w-full p-4 rounded-xl bg-gray-200"
            />
            <div
              as="button"
              className="absolute right-1 top-1/2 -translate-y-1/2 p-4 
          bg-gray-200 rounded-xl"
            >
              <Search style={{ color: "blue" }} />
            </div>
          </div>
          <div className="flex flex-1 ">
            <div className="flex self-center">
              <User className="ml-3" style={{ color: "blue" }} />
              <h1 className="font-bold text-sm">Sign Up/Sign In</h1>
              <p className="ml-2 text-lg text-gray-400">|</p>
              <ShoppingCart className="ml-3 " style={{ color: "cyan" }} />
              <h1 className="font-bold ml-1">Cart</h1>
            </div>
          </div>
        </div>

        <div className="flex mt-8 justify-center">
          <SelectDropdown />
        </div>

        <div>
          <Imageslides />
        </div>

        <div className="font-semibold translate-y-[-1160%] ml-5 flex flex-col">
          <div className="flex justify-between">
            <div>
              Grab the best deal{" "}
              <span className="text-blue-700">Smartphone</span>
            </div>
            <div className="flex">
              <h1>View All</h1>
              <ChevronRight size={20} className="flex self-center" />
            </div>
          </div>
          <div className="h-0.5 w-57 bg-blue-600"></div>
          <div className="h-0.5 opacity-50  bg-gray-300"></div>
        </div>

        <div>
          <CardComponent />
        </div>
        <div className="translate-y-[-900%] ml-5">
          <Nextcard />
        </div>
        <div className="translate-y-[-110%] flex justify-center">
          <Card2 />
        </div>
        <div className="translate-y-[-600%] ml-5">
          <Nextcard2 />
        </div>
        <div className="translate-y-[-35%]">
          <SimpleSlider />
        </div>
        <div className="mb-15">
          <Nextcard3 />
        </div>
        <div className=" flex justify-center">
          <Card3 />
        </div>
      </div>
      <div>
        <Card4 />
      </div>
    </>
  );
}

export default App;

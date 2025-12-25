import React from "react";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import Footer from "./Footer";

function Ceremonial() {
  return (
    <div>
      <Navbar />

      <div className="mt-[100px] flex justify-between">
        <div className=" text-left ml-[10px] w-[300px] h-[500px] ">
          <h1 className=" font-bold">Shopping Options</h1>
          <div>
            <select className="w-[250px] h-[30px] text-left mr-[90px] mt-[20px] border-b border-black">
              <option>COLOR FAMILY</option>
            </select>
          </div>
          <div>
            <select className="w-[250px] h-[30px]  mr-[90px] mt-[30px] border-b border-black">
              <option>SIZE</option>
            </select>
          </div>
        </div>
        <div className="mr-[60px] w-[900px] h-auto">
          <div className="flex">
            <h1 className=" mt-[35px] ml-[530px]">SORT BY</h1>
            <select className="w-[250px]  h-[30px] mt-[30px] ml-[20px] border-b border-black">
              <option>MOST RELEVANT</option>
              <option>MOST RELEVANT</option>
              <option>MOST RELEVANT</option>
              <option>MOST RELEVANT</option>
              <option>MOST RELEVANT</option>
              <option>MOST RELEVANT</option>
            </select>
          </div>
          <div className="flex justify-between mt-[80px]">
            <div className="w-[300px] h-[500px] hover:shadow-2xl rounded-lg cursor-pointer transition duration-300">
              <Link to='/ceremonial/ceremonialbag' >
              <img
                src="https://www.junaidjamshed.com/media/catalog/product/j/j/jjsw_607_4_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=755&width=589&canvas=589:755&dpr=2"
                className="w-[250px] h-[350px] ml-[20px]"
                alt=""
              ></img>
              <p className="text-left ml-[20px] mt-2 hover:underline">
                BEIGE SHERWANI
              </p>
              <h1 className="text-left ml-[20px] font-bold">PKR 65,000.00</h1>
              <button className="border border-black ml-[20px] mr-[180px] w-[150px] mt-2 h-[40px] hover:bg-black hover:text-white ">
                ADD TO BAG
              </button>
              </Link>
            </div>
            <div className="w-[300px] h-[500px] hover:shadow-2xl rounded-lg cursor-pointer transition duration-300">
              <img
                src="https://www.junaidjamshed.com/media/catalog/product/j/j/jjsw-603_1_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=755&width=589&canvas=589:755&dpr=2"
                className="w-[250px] h-[350px]  ml-[20px]"
                alt=""
              ></img>
              <p className="text-left  ml-[20px] mt-2 hover:underline">
                BLUE SHERWANI
              </p>
              <h1 className="text-left  ml-[20px] font-bold">PKR 80,000.00</h1>
              <button className="border border-black ml-[20px] mr-[180px] w-[150px] mt-2 h-[40px] hover:bg-black hover:text-white ">
                ADD TO BAG
              </button>
            </div>
            <div className="w-[300px] h-[500px] hover:shadow-2xl rounded-lg cursor-pointer transition duration-300">
              <img
                src="https://www.junaidjamshed.com/media/catalog/product/j/j/jjsw-599_1_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=755&width=589&canvas=589:755&dpr=2"
                className="w-[250px] h-[350px]  ml-[20px]"
                alt=""
              ></img>
              <p className="text-left  ml-[20px] mt-2 hover:underline">
                IVORY SHERWANI
              </p>
              <h1 className="text-left  ml-[20px] font-bold">PKR 50,000.00</h1>
              <button className="border border-black  ml-[20px] mr-[180px] w-[150px] mt-2 h-[40px] hover:bg-black hover:text-white ">
                ADD TO BAG
              </button>
            </div>
          </div>

          {/* 2nd */}

          <div className="flex justify-between mt-[50px]">
            <div className="w-[300px] h-[500px] hover:shadow-2xl rounded-lg cursor-pointer transition duration-300">
              <img
                src="https://www.junaidjamshed.com/media/catalog/product/j/s/jsw-594_6_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=755&width=589&canvas=589:755&dpr=2"
                className="w-[250px] h-[350px] ml-[20px]"
                alt=""
              ></img>
              <p className="text-left ml-[20px] mt-2 hover:underline">
                CREAM GOLD SHERWANI
              </p>
              <h1 className="text-left ml-[20px] font-bold">PKR 70,000.00</h1>
              <button className="border border-black ml-[20px] mr-[180px] w-[150px] mt-2 h-[40px] hover:bg-black hover:text-white ">
                ADD TO BAG
              </button>
            </div>
            <div className="w-[300px] h-[500px] hover:shadow-2xl rounded-lg cursor-pointer transition duration-300">
              <img
                src="https://www.junaidjamshed.com/media/catalog/product/j/s/jsw-593_3_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=755&width=589&canvas=589:755&dpr=2"
                className="w-[250px] h-[350px]  ml-[20px]"
                alt=""
              ></img>
              <p className="text-left  ml-[20px] mt-2 hover:underline">
                BLACK SHERWANI
              </p>
              <h1 className="text-left  ml-[20px] font-bold">PKR 75,000.00</h1>
              <button className="border border-black ml-[20px] mr-[180px] w-[150px] mt-2 h-[40px] hover:bg-black hover:text-white ">
                ADD TO BAG
              </button>
            </div>
            <div className="w-[300px] h-[500px] hover:shadow-2xl rounded-lg cursor-pointer transition duration-300">
              <img
                src="https://www.junaidjamshed.com/media/catalog/product/j/s/jsw-592_4_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=755&width=589&canvas=589:755&dpr=2"
                className="w-[250px] h-[350px]  ml-[20px]"
                alt=""
              ></img>
              <p className="text-left  ml-[20px] mt-2 hover:underline">
                BLACK SHERWANI
              </p>
              <h1 className="text-left  ml-[20px] font-bold">PKR 45,000.00</h1>
              <button className="border border-black  ml-[20px] mr-[180px] w-[150px] mt-2 h-[40px] hover:bg-black hover:text-white ">
                ADD TO BAG
              </button>
            </div>
          </div>
          {/* 3rd */}
          <div className="flex justify-between  mt-[50px]">
            <div className="w-[300px] h-[500px] hover:shadow-2xl rounded-lg cursor-pointer transition duration-300">
              <img
                src="https://www.junaidjamshed.com/media/catalog/product/j/s/jsw-591_4_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=755&width=589&canvas=589:755&dpr=2"
                className="w-[250px] h-[350px] ml-[20px]"
                alt=""
              ></img>
              <p className="text-left ml-[20px] mt-2 hover:underline">
                NAVY BLUE SHERWANI
              </p>
              <h1 className="text-left ml-[20px] font-bold">PKR 45,000.00</h1>
              <button className="border border-black ml-[20px] mr-[180px] w-[150px] mt-2 h-[40px] hover:bg-black hover:text-white ">
                ADD TO BAG
              </button>
            </div>
            <div className="w-[300px] h-[500px] hover:shadow-2xl rounded-lg cursor-pointer transition duration-300">
              <img
                src="https://www.junaidjamshed.com/media/catalog/product/j/s/jsw-590_1_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=755&width=589&canvas=589:755&dpr=2"
                className="w-[250px] h-[350px]  ml-[20px]"
                alt=""
              ></img>
              <p className="text-left  ml-[20px] mt-2 hover:underline">
                GREYISH GREEN SHERWANI
              </p>
              <h1 className="text-left  ml-[20px] font-bold">PKR 45,000.00</h1>
              <button className="border border-black ml-[20px] mr-[180px] w-[150px] mt-2 h-[40px] hover:bg-black hover:text-white ">
                ADD TO BAG
              </button>
            </div>
            <div className="w-[300px] h-[500px] hover:shadow-2xl rounded-lg cursor-pointer transition duration-300">
              <img
                src="https://www.junaidjamshed.com/media/catalog/product/j/s/jsw-589_5_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=755&width=589&canvas=589:755&dpr=2"
                className="w-[250px] h-[350px]  ml-[20px]"
                alt=""
              ></img>
              <p className="text-left  ml-[20px] mt-2 hover:underline">
                FAWN SHERWANI
              </p>
              <h1 className="text-left  ml-[20px] font-bold">PKR 545,000.00</h1>
              <button className="border border-black  ml-[20px] mr-[180px] w-[150px] mt-2 h-[40px] hover:bg-black hover:text-white ">
                ADD TO BAG
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Ceremonial;

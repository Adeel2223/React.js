
import React, { useState } from "react";
import UnstitchedCart from "./UnstitchedCart";
function UnstitchedBag() {
    const [showCart, setShowCart] = useState(false);
  return (
    <div>
 <div className="flex justify-evenly mt-[70px]">
        <div>
          <img
            src="https://www.junaidjamshed.com/media/catalog/product/2/5/25-3625_1_.jpg?width=436&height=560&canvas=436,560&optimize=medium&bg-color=255,255,255&fit=bounds"
            className="w-[300px] h-[400px]"
            alt=""
          ></img>
        </div>
        <div className=" mr-[20px] w-[600px] h-auto text-left">
          <h1 className="text-2xl">BLUE VELVET EMBROIDERED UNSTITCHED 3PC
</h1>
          <p className="mt-2 text-gray-500">SKU#:10000172606</p>
          <p className="mt-2 text-gray-500">JLAWN-W-25-3625 LUXE-C-3
</p>
          <h1 className="text-2xl text gray-500 "> In stock</h1>
          <p className=" mt-2 font-bold text-[10px] hover:text gray-500 hover:underline">
            BE THE FIRST TO REVIEW THE PRODUCT
          </p>
          <h1 className="text-2xl font-bold mt-2 ">PKR 14,392.00</h1>
          <hr className="mt-2"></hr>
          <h1 className="mt-5">
            Pay In 3 Installmenst of
            <span className="text-green-500 font-bold">PKR 4797.33 </span>
          </h1>
          <h1 className="text-[15px] mt-[20px] ">
            MAKE TO ORDER <span className="text-red-500  font-bold">*</span>
          </h1>
          <select className="w-[400px] h-8 px-3 rounded-md bg-white text-gray-700 border border-blue-500 shadow-[0_0_6px_rgba(30,144,255,0.6)] outline-none">
            <option className="selected hidden">-- Please Select --</option>
            <option className="text-black ">Custom Fit</option>
          </select>
          <br />
      
          <button onClick={() => setShowCart(true)} className="w-[200px] h-[50px] border border-black mt-[20px] hover:bg-black hover:text-white">
            ADD TO BAG
          </button>
          
      {showCart && (
        <div className="fixed top-0 right-0 w-96 h-full bg-white shadow-lg z-50">
          <button onClick={() => setShowCart(false)}>Close</button>
          <UnstitchedCart />
        </div>
      )}
         
          
          
          <p className="mt-[50px]">
            Beige jawawar sherwani with embossed Khaddi textured fabric in
            traditional cut, heavy embroidery on collar, button, pocket and
            sleeves. It’s emb based on a jewelry theme which gives the outfit
            royal appearance.
          </p>
          <hr className="mt-5"></hr>
          <select className="w-[600px] mt-[20px] font-bold h-8 border-b border-black">
            <option>Details</option>
          </select>
          <select className="w-[600px] font-bold mt-[20px] h-8 border-b border-black">
            <option>More Information</option>
          </select>
          <select className="w-[600px] font-bold  mt-[20px] h-8 border-b border-black">
            <option>Reviews</option>
          </select>
        </div>
      </div>

      <div className="w-[1200px] mx-auto  mt-[150px]">
        <h1 className="text-left text-3xl ml-[90px]">ADD A GIFT BOX</h1>
        <div className="flex justify-evenly ml-7 ">
          <div className="w-[290px] h-[450px]">
            <img
              src="https://www.junaidjamshed.com/media/catalog/product/d/a/dark_brown_exclusive_gift_box_1_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=265&width=265&canvas=265:265&dpr=2"
              className="w-[300px] h-[300px] ml-[20px]"
              alt=""
            ></img>
            <p className="text-left ml-[20px] mt-2 hover:underline">
              DARK BROWN EXCLUSIVE GIFT BOX
            </p>
            <h1 className="text-left ml-[20px] font-bold">PKR 1,090.00</h1>
            <button className="border border-black ml-[20px] mr-[180px] w-[150px] mt-2 h-[40px] hover:bg-black hover:text-white ">
              ADD TO BAG
            </button>
          </div>
          <div className="w-[290px] h-[450px] ">
            <img
              src="https://www.junaidjamshed.com/media/catalog/product/m/a/maroon_exclusive_gift_box_1_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=265&width=265&canvas=265:265&dpr=2"
              className="w-[300px] h-[300px] ml-[20px]"
              alt=""
            ></img>
            <p className="text-left ml-[20px] mt-2 hover:underline">
              MAHROO EXCLUSIVE GIFT BOX
            </p>
            <h1 className="text-left ml-[20px] font-bold">PKR 1,090.00</h1>
            <button  
             className="border border-black ml-[20px] mr-[180px] w-[150px] mt-2 h-[40px] hover:bg-black hover:text-white ">
              ADD TO BAG
            </button>
          </div>
          <div className="w-[290px] h-[450px] ">
            <img
              src="https://www.junaidjamshed.com/media/catalog/product/b/r/brown_exclusive_gift_box_1_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=265&width=265&canvas=265:265&dpr=2"
              className="w-[300px] h-[300px] ml-[20px]"
              alt=""
            ></img>
            <p className="text-left ml-[20px] mt-2 hover:underline">
              BROWN EXCLUSIVE GIFT BOX
            </p>
            <h1 className="text-left ml-[20px] font-bold">PKR 1,090.00</h1>
            <button className="border border-black ml-[20px] mr-[180px] w-[150px] mt-2 h-[40px] hover:bg-black hover:text-white ">
              ADD TO BAG
            </button>
          </div>

          <div className="w-[290px] h-[450px]">
            <img
              src="https://www.junaidjamshed.com/media/catalog/product/b/l/blue_exclusive_gift_box_1_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=265&width=265&canvas=265:265&dpr=2"
              className="w-[300px] h-[300px] ml-[20px]"
              alt=""
            ></img>
            <p className="text-left ml-[20px] mt-2 hover:underline">
              BLUE EXCLUSIVE GIFT BOX
            </p>
            <h1 className="text-left ml-[20px] font-bold">PKR 1,090.00</h1>
            <button className="border border-black ml-[20px] mr-[180px] w-[150px] mt-2 h-[40px] hover:bg-black hover:text-white ">
              ADD TO BAG
            </button>
          </div>
        </div>
      </div>

      <h1 className="text-2xl mt-4">RELATED PRODUCTS</h1>
      <div className="flex justify-evenly mt-[50px] mx-auto w-[1250px] h-[500px]">
        <div className="w-[320px] h-[450px] hover:shadow-2xl rounded-lg cursor-pointer transition duration-300">
          <img
            src="https://www.junaidjamshed.com/media/catalog/product/2/5/25-3352_2_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=640&width=640&canvas=640:640&dpr=2"
            className="w-[300px] h-[350px] ml-[20px]"
            alt=""
          ></img>
          <p className="text-left ml-[50px] mt-2 hover:underline">
            MULTICOLOR KHADDAR DIGITAL PRINTED UNSTITCHED 2PC

          </p>
          <h1 className="font-bold">PKR 45,000.00</h1>
        </div>

        <div className="w-[320px] h-[450px] hover:shadow-2xl rounded-lg cursor-pointer transition duration-300">
          <img
            src="https://www.junaidjamshed.com/media/catalog/product/j/d/jds-25-1179_1_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=640&width=640&canvas=640:640&dpr=2"
            className="w-[300px] h-[350px] ml-[20px]"
            alt=""
          ></img>
          <p className="text-left ml-[50px] mt-2 hover:underline">
            GREYISH GREEN SHERWANI
          </p>
          <h1 className=" font-bold">PKR 45,000.00</h1>
        </div>
        <div className="w-[320px] h-[450px] hover:shadow-2xl rounded-lg cursor-pointer transition duration-300">
          <img
            src="https://www.junaidjamshed.com/media/catalog/product/3/0/3091_1_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=640&width=640&canvas=640:640&dpr=2"
            className="w-[300px] h-[350px] ml-[20px]"
            alt=""
          ></img>
          <p className="text-left ml-[50px] mt-2 hover:underline">
            MATT PURPLE SHERWANI
          </p>
          <h1 className="font-bold">PKR 45,000.00</h1>
        </div>
        <div className="w-[320px] h-[450px] hover:shadow-2xl rounded-lg cursor-pointer transition duration-300">
          <img
            src="https://www.junaidjamshed.com/media/catalog/product/j/d/jds-24-1071_1_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=640&width=640&canvas=640:640&dpr=2"
            className="w-[300px] h-[350px] ml-[20px]"
            alt=""
          ></img>
          <p className="text-left ml-[50px] mt-2 hover:underline">
            BLUE SHERWANI
          </p>
          <h1 className=" font-bold">PKR 80,000.00</h1>
        </div>
      </div>




      
    </div>
  )
}

export default UnstitchedBag

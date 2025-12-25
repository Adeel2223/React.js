import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { Link } from "react-router-dom";
function Unstitched() {
  return (
    <div>
        <Navbar />
<div className='mt-5'>
    <img src='https://www.junaidjamshed.com/media/catalog/category/winter-uns.jpg' alt=''></img>
</div>
      <div className="mt-[100px] flex justify-between">
        <div className=" text-left ml-[10px] w-[300px] h-[500px] ">
          <h1 className=" font-bold">Shopping Options</h1>
          <div>
            <select className="w-[250px] h-[30px] text-left mr-[90px] mt-[20px] border-b border-black">
              <option>FABRIC</option>
            </select>
          </div>
          <div>
            <select className="w-[250px] h-[30px]  mr-[90px] mt-[30px] border-b border-black">
              <option>STYLING</option>
            </select>
          </div>
           <div>
            <select className="w-[250px] h-[30px]  mr-[90px] mt-[30px] border-b border-black">
              <option>COLOUR FAMILY</option>
            </select>
          </div>
           <div>
            <select className="w-[250px] h-[30px]  mr-[90px] mt-[30px] border-b border-black">
              <option>SEASON</option>
            </select>
          </div>
           <div>
            <select className="w-[250px] h-[30px]  mr-[90px] mt-[30px] border-b border-black">
              <option>PRODUCT CATEGORY</option>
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
            <div className="w-[300px] h-[550px] hover:shadow-2xl rounded-lg cursor-pointer transition duration-300">
              <Link to='/unstitched/unstitchedbag' >
              <img
                src="https://www.junaidjamshed.com/media/catalog/product/2/5/25-3625_1_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=755&width=589&canvas=589:755&dpr=2"
                className="w-[250px] h-[350px] ml-[20px]"
                alt=""
              ></img>
              <p className="text-left ml-[20px] mt-2 ">
                BLUE VELVET EMBROIDERED UNSTITCHED 3PC
              </p>
              <div className='flex justify-evenly mt-3 ' >
                <h1 className='w-[80px] bg-red-500 text-white text-center'>20% OFF</h1>
              <h1 className="mr-[40px] text-red-500 font-bold">PKR 14,392.00</h1>
              </div>
              <h1 className='line-through text-black-500 ml-[20px]'> PKR 17,990.00</h1>
              <button className="border border-black ml-[20px] mr-[180px] w-[150px] mt-2 h-[40px] hover:bg-black hover:text-white ">
                ADD TO BAG
              </button>
              </Link>
            </div>
            <div className="w-[300px] h-[550px] hover:shadow-2xl rounded-lg cursor-pointer transition duration-300">
              <img
                src="https://www.junaidjamshed.com/media/catalog/product/2/5/25-3644_1_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=755&width=589&canvas=589:755&dpr=2"
                className="w-[250px] h-[350px]  ml-[20px]"
                alt=""
              ></img>
              <p className="text-left  ml-[20px] mt-2 hover:underline">
              MULTICOLOR CAMBRIC PRINTED UNSTITCHED 3PC
              </p>
               <div className='flex justify-evenly mt-3 ' >
                <h1 className='w-[80px] bg-red-500 text-white text-center'>20% OFF</h1>
              <h1 className="mr-[40px] text-red-500 font-bold">PKR 7,592.00</h1>
              </div>
              <h1 className='line-through text-black-500 ml-[20px]'> PKR 9,490.00</h1>
              <button className="border border-black ml-[20px] mr-[180px] w-[150px] mt-2 h-[40px] hover:bg-black hover:text-white ">
                ADD TO BAG
              </button>
            </div>
            <div className="w-[300px] h-[550px] hover:shadow-2xl rounded-lg cursor-pointer transition duration-300">
              <img
                src="https://www.junaidjamshed.com/media/catalog/product/3/6/3622_1_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=755&width=589&canvas=589:755&dpr=2"
                className="w-[250px] h-[350px]  ml-[20px]"
                alt=""
              ></img>
              <p className="text-left  ml-[20px] mt-2 hover:underline">
          GREY WOVEN VISCOSE EMBROIDERED UNSTITCHED 3PC

              </p>
             <div className='flex justify-evenly mt-3 ' >
                <h1 className='w-[80px] bg-red-500 text-white text-center'>20% OFF</h1>
              <h1 className="mr-[40px] text-red-500 font-bold">PKR 7,592.00</h1>
              </div>
              <h1 className='line-through text-black-500 ml-[20px]'> PKR 9,490.00</h1>
              <button className="border border-black  ml-[20px] mr-[180px] w-[150px] mt-2 h-[40px] hover:bg-black hover:text-white ">
                ADD TO BAG
              </button>
            </div>
          </div>

          {/* 2nd */}

          <div className="flex justify-between mt-[50px]">
            <div className="w-[300px] h-[550px] hover:shadow-2xl rounded-lg cursor-pointer transition duration-300">
              <img
                src="https://www.junaidjamshed.com/media/catalog/product/2/5/25-3627_1_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=755&width=589&canvas=589:755&dpr=2"
                className="w-[250px] h-[350px] ml-[20px]"
                alt=""
              ></img>
              <p className="text-left ml-[20px] mt-2 hover:underline">
              OFF WHITE KARANDI EMBROIDERED UNSTITCHED 3PC
              </p>
              <div className='flex justify-evenly mt-3 ' >
                <h1 className='w-[80px] bg-red-500 text-white text-center'>20% OFF</h1>
              <h1 className="mr-[40px] text-red-500 font-bold">PKR 7,592.00</h1>
              </div>
              <h1 className='line-through text-black-500 ml-[20px]'> PKR 9,490.00</h1>
              <button className="border border-black ml-[20px] mr-[180px] w-[150px] mt-2 h-[40px] hover:bg-black hover:text-white ">
                ADD TO BAG
              </button>
            </div>
            <div className="w-[300px] h-[550px] hover:shadow-2xl rounded-lg cursor-pointer transition duration-300">
              <img
                src="https://www.junaidjamshed.com/media/catalog/product/2/5/25-3629_1_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=755&width=589&canvas=589:755&dpr=2"
                className="w-[250px] h-[350px]  ml-[20px]"
                alt=""
              ></img>
              <p className="text-left  ml-[20px] mt-2 hover:underline">
                BLUE KARANDI EMBROIDERED UNSTITCHED 3PC

              </p>
                 <div className='flex justify-evenly mt-3 ' >
                <h1 className='w-[80px] bg-red-500 text-white text-center'>20% OFF</h1>
              <h1 className="mr-[40px] text-red-500 font-bold">PKR 7,592.00</h1>
              </div>
              <h1 className='line-through text-black-500 ml-[20px]'> PKR 9,490.00</h1>
              <button className="border border-black ml-[20px] mr-[180px] w-[150px] mt-2 h-[40px] hover:bg-black hover:text-white ">
                ADD TO BAG
              </button>
            </div>
            <div className="w-[300px] h-[550px] hover:shadow-2xl rounded-lg cursor-pointer transition duration-300">
              <img
                src="https://www.junaidjamshed.com/media/catalog/product/3/6/3623_3_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=755&width=589&canvas=589:755&dpr=2"
                className="w-[250px] h-[350px]  ml-[20px]"
                alt=""
              ></img>
              <p className="text-left  ml-[20px] mt-2 hover:underline">
                BLACK VELVET EMBROIDERED UNSTITCHED 3PC

              </p>
             <div className='flex justify-evenly mt-3 ' >
                <h1 className='w-[80px] bg-red-500 text-white text-center'>20% OFF</h1>
              <h1 className="mr-[40px] text-red-500 font-bold">PKR 14,392.00</h1>
              </div>
              <h1 className='line-through text-black-500 ml-[20px]'> PKR 17,990.00</h1>
              <button className="border border-black  ml-[20px] mr-[180px] w-[150px] mt-2 h-[40px] hover:bg-black hover:text-white ">
                ADD TO BAG
              </button>
            </div>
          </div>
          {/* 3rd */}
          <div className="flex justify-between  mt-[50px]">
            <div className="w-[300px] h-[550px] hover:shadow-2xl rounded-lg cursor-pointer transition duration-300">
              <img
                src="https://www.junaidjamshed.com/media/catalog/product/3/6/3624_1__1.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=755&width=589&canvas=589:755&dpr=2"
                className="w-[250px] h-[350px] ml-[20px]"
                alt=""
              ></img>
              <p className="text-left ml-[20px] mt-2 hover:underline">
               MAROON VELVET EMBROIDERED UNSTITCHED 3PC
              </p>
                <div className='flex justify-evenly mt-3 ' >
                <h1 className='w-[80px] bg-red-500 text-white text-center'>20% OFF</h1>
              <h1 className="mr-[40px] text-red-500 font-bold">PKR 14,392.00</h1>
              </div>
              <h1 className='line-through text-black-500 ml-[20px]'> PKR 17,990.00</h1>
              <button className="border border-black ml-[20px] mr-[180px] w-[150px] mt-2 h-[40px] hover:bg-black hover:text-white ">
                ADD TO BAG
              </button>
            </div>
            <div className="w-[300px] h-[550px] hover:shadow-2xl rounded-lg cursor-pointer transition duration-300">
              <img
                src="https://www.junaidjamshed.com/media/catalog/product/2/5/25-3628_1_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=755&width=589&canvas=589:755&dpr=2"
                className="w-[250px] h-[350px]  ml-[20px]"
                alt=""
              ></img>
              <p className="text-left  ml-[20px] mt-2 hover:underline">
                BLACK KARANDI EMBROIDERED UNSTITCHED 3PC

              </p>
              <div className='flex justify-evenly mt-3 ' >
                <h1 className='w-[80px] bg-red-500 text-white text-center'>20% OFF</h1>
              <h1 className="mr-[40px] text-red-500 font-bold">PKR 7,592.00</h1>
              </div>
              <h1 className='line-through text-black-500 ml-[20px]'> PKR 9,490.00</h1>
              <button className="border border-black ml-[20px] mr-[180px] w-[150px] mt-2 h-[40px] hover:bg-black hover:text-white ">
                ADD TO BAG
              </button>
            </div>
            <div className="w-[300px] h-[500px] hover:shadow-2xl rounded-lg cursor-pointer transition duration-300">
              <img
                src="https://www.junaidjamshed.com/media/catalog/product/2/5/25-3643_1_.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=755&width=589&canvas=589:755&dpr=2"
                className="w-[250px] h-[350px]  ml-[20px]"
                alt=""
              ></img>
              <p className="text-left  ml-[20px] mt-2 hover:underline">
               MULTICOLOR CAMBRIC PRINTED UNSTITCHED 3PC

              </p>
              <div className='flex justify-evenly mt-3 ' >
                <h1 className='w-[80px] bg-red-500 text-white text-center'>20% OFF</h1>
              <h1 className="mr-[40px] text-red-500 font-bold">PKR 3,592.00</h1>
              </div>
              <h1 className='line-through text-black-500 ml-[20px]'> PKR 4,490.00</h1>
              <button className="border border-black  ml-[20px] mr-[180px] w-[150px] mt-2 h-[40px] hover:bg-black hover:text-white ">
                ADD TO BAG
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Unstitched

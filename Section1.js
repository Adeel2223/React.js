import React from 'react'

import { Link } from 'react-router-dom';
function Section1() {
  return (
    <div>
         <div className="bg-black text-white">
        <div className="flex justify-between items-center p-4">
          <div className="flex justify-between w-[100px]">
            <img
              className="w-5 h-4 ml-[70px]"
              src="https://www.mrflag.com/wp-content/uploads/2018/11/Pakistan.png"
              alt=""
            />
            <h3 className="pl-3">PK</h3>
          </div>
          <Link to="/header">
            <h1 className="text-5xl font-bold pl-20 cursor-pointer">J.</h1>
          </Link>

          <div>
            <input type='text' placeholder='Search Here' className='rounded-sm h-9 text-black'></input>
            <a href="hj" className="pl-3">
              Cart
            </a>
            <select className="pl-3 text-white bg-black">
              <option>PKR</option>
              <option>AUD</option>
              <option>AED</option>
            </select>
          </div>
        </div>

        <div className="flex justify-center flex-wrap py-3 bg-black">
          <a href="jkjk" className="pl-5 text-xs">
            SYNCC
          </a>
          <a href="jkjk" className="pl-5 text-xs">
            CAST & CREW
          </a>
          <a href="jkjk" className="pl-5 text-xs">
            WOMEN
          </a>
          <a href="jkjk" className="pl-5 text-xs">
            MEN
          </a>
          <a href="jkjk" className="pl-5 text-xs">
            BOYS & GIRLS
          </a>
          <a href="jkjk" className="pl-5 text-xs">
            FRAGRANCES
          </a>
          <a href="jkjk" className="pl-5 text-xs">
            MAKEUP
          </a>
          <a href="jkjk" className="pl-5 text-xs">
            SKINCARE
          </a>
          <a href="jkjk" className="pl-5 text-xs text-red-500 mr-[100px]">
            SALE
          </a>
        </div>
      </div>
    </div>
  )
}

export default Section1

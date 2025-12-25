import React from 'react';

function Navbar() {
  return (
    <div className="sticky top-0 z-50 bg-white">
      <div className="flex justify-between pt-5 bg-gray-200 text-gray-500">
        <div className="pl-5 pb-3 text-xs">
          <a href="jia" className="pl-3">
            SIGN IN
          </a>
          <a href="kk" className="pl-3">
            TRACKING ORDER
          </a>
          <a href="nk" className="pl-3">
            GIFTING
          </a>
        </div>
        <div className="w-[350px] flex justify-between">
          <h1 className="text-xs">Perfect gift, Every time.</h1>
          <h3 className="text-yellow-500 text-xs pr-[54px]">
            Click here to shop E-Gift Cards!.
          </h3>
        </div>
      </div>

<div className='flex'>
  <details >
    <summary class=" p-3 cursor-pointer"><i className="fa-solid fa-bars text-3xl" ></i></summary>
    <ul className='w-[200px] bg-grey-300  h-[200px]  ml-[30px]   text-2xl'>
      <li>Home</li>
       <li>About</li>
        <li>Contact</li>
         <li>Service</li>
    </ul>
  </details>
   <h5 className="pr-4 mt-[18px] mx-auto text-3xl ">Welcome To J.</h5>
</div>













  
   
    </div>
  );
}

export default Navbar;

import React from 'react'

function Section1() {
  return (
    <div>
       <div>
        <video
          src="https://www.junaidjamshed.com/media/weltpixel/owlcarouselslider/videos/luminous-web.mp4"
          autoPlay
          muted="autoplay"
        ></video>
      </div>
      <div className="flex justify-evenly mt-[70px]">
        <div>
          <h1 className="text-3xl">SHOP FOR NEW ARRIVAL</h1>
        </div>
        <div>
          <div className="flex justify-between">
            <h1 className="border border-black w-[150px] h-[50px] mr-5 bg-black text-white flex items-center justify-center rounded-2xl hover:bg-white hover:text-black">
              WOMEN
            </h1>
            <h1 className="border border-black w-[150px] h-[50px] mr-5 bg-black text-white flex items-center justify-center rounded-2xl hover:bg-white hover:text-black">
              MEN
            </h1>
            <h1 className="border border-black w-[150px] h-[50px] mr-5 bg-black text-white flex items-center justify-center rounded-2xl hover:bg-white hover:text-black ">
              BOYS & GIRLS
            </h1>
            <h1 className="border border-black w-[150px] h-[50px] mr-5 bg-black text-white flex items-center justify-center rounded-2xl hover:bg-white hover:text-black ">
              FRAGRANCES
            </h1>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Section1

import React from 'react'

function Footer() {
  return (
    <div>
       <div className="w-auto h-[200px] bg-black mt-[50px] border border-black">
        <h1 className="text-white font-bold text-2xl mt-[20px] flex justify-center">
          BE THE FIRST
        </h1>
        <p className="w-[400px] mx-auto text-white mt-[10px] flex justify-center">
          New arrivals. Exclusive previews. First access to sales. Sign up to
          stay in the know.
        </p>
        <div className="flex justify-evenly w-[450px] mx-auto mt-[20px] ">
          <input
            type="text"
            placeholder="Enter your Email Address"
            className="w-[200px]"
          ></input>
          <buton  className="w-[100px] text-white border border-white flex justify-center">
            SIGN UP
          </buton>
        </div>
      </div>

      <div className="flex justify-evenly  mt-[60px]">
        <div className=" w-[400px] h-[300px] mr-[50px] text-left  ">
          <h1 className="text-2xl ">
            Need Help? <span className="ml-[50px]">CATALOGUE</span>
          </h1>
          <div className="flex">
            <i class="fa-solid fa-phone mt-6 mr-1"></i>
            <h1 className="mt-[20px]">+922 137 170 445 </h1>
          </div>
          <span>(Mon - Sat: 9:30am - 10:00pm | Sun: 11am - 8pm)</span>
          <div className="flex">
            <i class="fa-solid fa-envelope  mt-6 mr-1"></i>
            <p className="mt-[20px]">eshop@junaidjamshed.com</p>
          </div>
        </div>
        <div className=" text-left mr-[80px] ">
          <h1 className="text-2xl ">Customer Service</h1>
          <h1 className="mt-[20px]">Contact Us </h1>
          <h1>Delivery & Orders</h1>
          <h1>Terms & Conditions</h1>
          <h1>Privacy Policy</h1>
          <h1>Track My Order</h1>
          <h1>Payment Guide</h1>
          <h1>Fabric Glossary</h1>
        </div>
        <div className="mr-[30px]">
          <h1 className="text-2xl ">Company</h1>
          <h1 className="mt-[20px]">About Us </h1>
          <h1>Careers </h1>
          <h1>Store Addresses </h1>
          <h1>Corporate</h1>
        </div>
        <div className=" mr-[50px]">
          <h1 className="text-2xl ">FOLLOW US</h1>
          <i className="fa-brands fa-facebook hover:bg-blue-500 hover:rounded-md hover:text-white text-2xl mr-2 pt-[5px] w-[50px] h-[40px] mt-[30px]"></i>
          <i class="fa-brands fa-twitter hover:bg-blue-400 hover:rounded-md hover:text-white pt-[5px] w-[50px] h-[40px] text-2xl mr-2"></i>
          <i class="fa-brands fa-youtube hover:bg-red-500 text-2xl mr-2 hover:rounded-md hover:text-white pt-[5px] w-[50px] h-[40px]"></i>
          <i class="fa-brands fa-linkedin-in hover:bg-blue-300 text-2xl hover:rounded-md hover:text-white pt-[5px] w-[50px] h-[40px]"></i>
        </div>
      </div>
      <div className="flex justify-between mb-[30px] h-[80px] ">
        <div className="w-[450px] h-[30px] flex justify-between ">
          <img
            src="https://www.junaidjamshed.com/media/wysiwyg/ubl_pay_logo.png"
            alt=""
          ></img>
          <img
            src="https://www.junaidjamshed.com/media/wysiwyg/Raast_Logo-1.png"
            alt=""
          ></img>
          <img
            src="https://www.junaidjamshed.com/media/wysiwyg/paypak.png"
            alt=""
          ></img>
          <img
            src="https://www.junaidjamshed.com/media/wysiwyg/American-Express-1.png"
            alt=""
          ></img>
          <img
            src="https://www.junaidjamshed.com/media/wysiwyg/unionpay_logo.png"
            alt=""
          ></img>
        </div>
        <div className="w-[150px] h-[30px] flex justify-evenly mr-[30px]">
          <img
            src="https://www.junaidjamshed.com/media/wysiwyg/pci-dss-logo-1.png"
            alt=""
          ></img>
          <img
            src="https://www.junaidjamshed.com/media/wysiwyg/SSLlogo1.jpeg"
            alt=""
          ></img>
        </div>
      </div>
    </div>
  )
}

export default Footer;

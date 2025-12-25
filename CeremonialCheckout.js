import React from "react";

function CeremonialCheckout() {
  return (
    <div>
      <div className="flex bg-black text-white">
        <div>
          <p className="ml-3 pt-[10px]">CONTINUE SHOPPING</p>
        </div>
        <div className="mx-auto">
          <h2 className="text-4xl">J.</h2>
        </div>
        <div className="mr-3">
          <p>+92 21 111 112 111</p>
          <p> eshop@junaidjamshed.com</p>
        </div>
      </div>

      <div className="flex justify-evenly mt-[50px]">
        <img
          className="ml-auto"
          src="https://www.freeiconspng.com/uploads/lock-icon-33.png"
          width="70"
          height="50"
          alt=""
        ></img>
        <h1 className="mr-auto mt-3 text-5xl">SECURE CHECKOUT</h1>
      </div>

      <div className="flex justify-between mt-[100px]">
        <div className="w-[900px] h-auto border-r border-black ml-[20px] text-left">
          <h1 className="mt-3 mb-6  text-3xl">Shipping Address</h1>
          <label className="mt-5 font-bold">
            {" "}
            Email Address <span className="text-red-500">*</span>
          </label>
          <br></br>
          <input
            className='w-[300px] mt-3 border-b border-black  hover:border-blue-500 hover:shadow-[0_0_6px_2px_rgba(30,144,255,0.7)] focus:outline-none" '
            type="text"
          ></input>
          <p className="mt-6">You can create an account after checkout.</p>
          <hr className="mt-6"></hr>
          <div className="flex mt-6">
            <div>
              <label className="font-bold">
                First Name <span className="text-red-500">*</span>
              </label>
              <br></br>
              <input
                className="w-[300px] mt-3 border-b border-black  hover:border-blue-500 hover:shadow-[0_0_6px_2px_rgba(30,144,255,0.7)] focus:outline-none"
                type="text"
              ></input>
            </div>
            <div className="ml-[40px]">
              <label className="font-bold">
                {" "}
                Last Name <span className="text-red-500">*</span>
              </label>
              <br></br>
              <input
                className="w-[300px] mt-3 border-b border-black hover:border-blue-500 hover:shadow-[0_0_6px_2px_rgba(30,144,255,0.7)] focus:outline-none "
                type="text"
              ></input>
            </div>
          </div>
          <div className="mt-8">
            <label className="font-bold ">
              {" "}
              Street Address <span className="text-red-500">*</span>
            </label>
            <br></br>
            <input
              className='w-[645px] mt-3 border-b border-black  hover:border-blue-500 hover:shadow-[0_0_6px_2px_rgba(30,144,255,0.7)] focus:outline-none" '
              type="text"
            ></input>
          </div>
          <div className="flex mt-7">
            <div>
              <label className="font-bold">
                Select Country <span className="text-red-500">*</span>
              </label>
              <br></br>
              <select className="w-[300px] mt-3 border-b border-black">
                <option>Pakistan</option>
                <option>New zealand</option>
                <option>Ireland</option>
                <option>Hong Kong</option>
                <option>UAE</option>
                <option>UK</option>
              </select>
            </div>
            <div className="ml-[40px]">
              <label className="font-bold">
                State/Province <span className="text-red-500">*</span>
              </label>
              <br></br>
              <input
                className="w-[300px] mt-3 border-b border-black hover:border-blue-500 hover:shadow-[0_0_6px_2px_rgba(30,144,255,0.7)] focus:outline-none "
                type="text"
              ></input>
            </div>
          </div>
          <div className="flex mt-7">
            <div>
              <label className="font-bold">
                Select City <span className="text-red-500">*</span>
              </label>
              <br></br>
              <select className="w-[300px] mt-3 border-b border-black">
                <option>Lahore</option>
                <option>Islamabad</option>
                <option>Multan</option>
                <option>Rawalpindi</option>
                <option>Peshawar</option>
                <option>Faislabads</option>
              </select>
            </div>
            <div className="ml-[40px]">
              <label className="font-bold">
                Zip/Postal Code <span className="text-red-500">*</span>
              </label>
              <br></br>
              <input
                className="w-[300px] mt-3 border-b border-black hover:border-blue-500 hover:shadow-[0_0_6px_2px_rgba(30,144,255,0.7)] focus:outline-none "
                type="text"
              ></input>
            </div>
          </div>
          <div className="mt-6">
            <label className="mt-3 font-bold">
              {" "}
              Phone Number <span className="text-red-500">*</span>
            </label>
            <br></br>
            <input
              className='w-[300px] mt-3 border-b border-black  hover:border-blue-500 hover:shadow-[0_0_6px_2px_rgba(30,144,255,0.7)] focus:outline-none" '
              type="text"
            ></input>
          </div>

          <div className="flex justify-between mt-[100px]">
            <h1 className="text-2xl">Shipping Methods</h1>
            <p className="hover:text-gray-300 mr-[30px]">
              See Our Shipping Policy
            </p>
          </div>
          <div className="flex justify-evenly mt-[30px]">
            <div className="w-[100px]">
              <h1 className="font-bold">Select Method</h1>
              <input type="radio" className="mt-5"></input>
            </div>
            <div className="w-[100px]  ">
              <h1 className="font-bold">Price</h1>
              <h1 className="mt-7 font-bold"> PKR 149.00</h1>
            </div>
            <div className="w-[100px] ">
              <h1 className="font-bold">Method Title</h1>
              <h1 className="mt-7">Fixed</h1>
            </div>
            <div className="w-[150px] mr-[200px]">
              <h1 className="font-bold">Carrier Title</h1>
              <h1 className="mt-7">Local Shippment</h1>
            </div>
          </div>

          <button className="w-[100px] h-[50px] border border-black ml-[700px] hover:bg-black hover:text-white ">
            Next
          </button>
        </div>

        <div className="w-[400px] border-l border-black">
          <div className="w-[300px] h-[300px] border border-black mx-auto mt-[100px]">
            <h1 className="mt-3 text-2xl">Order Summary</h1>
            <select className="border-b border-black mt-4 w-[200px]">
              <option>1 Item in Cart</option>
            </select>
            <div className="flex justify-evenly mt-8">
              <div>
                <img
                  src="https://www.junaidjamshed.com/media/catalog/product/j/j/jjsw_607_4_.jpg?width=436&height=560&canvas=436,560&optimize=medium&bg-color=255,255,255&fit=bounds"
                  className="w-[70px] h-[70px]"
                  alt=""
                ></img>
              </div>
              <div>
                <h1>BEIGE SHERWANI</h1>
                <p>
                  QTY: <spna>1</spna>
                </p>
                <h1>PKR 65000.00</h1>
              </div>
            </div>
            <div className="ml-[120px] mt-2">
              <select className="w-[120px] selected-hidden ">
                <option>View Details</option>
                <option className="font-bold">MAKE TO ORDERS:</option>
                <option>Custom Fit</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CeremonialCheckout;

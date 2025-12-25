
import { Link } from "react-router-dom";
import React, { useState } from "react";


function CeremonialCart() {
  const [num, setNum] = useState(1);
  const decreament = ()=> {
    if (num > 1){
      setNum(num - 1);
    }
  }
  
  const increament = ()=> setNum(num + 1);
  return (
    <div >
     <div className="flex justify-between p-4">
  <div className="w-[500px] h-[300px] ">
    <img
      src="https://www.junaidjamshed.com/media/catalog/product/j/j/jjsw_607_4_.jpg"
      className="w-[350px] h-[400px] ml-[140px]"
      alt=""
    />
  </div>

  <div className="w-[500px] font-bold text-2xl text-left mr-[150px]">
    <h1 className=" hover:underline hover:text-gray-500">
      BEIGE SHERWANI
    </h1>
    <h1 className="text-[15px] mt-2">
      MAKE TO ORDER: <span className="text-gray-500">CUSTOM FIT</span>
    </h1>
    <p className=" mt-5">
      QTY: <span onClick={decreament} className="text-gray-500">&lt;</span>
      <span className="ml-1">{num} </span>
      <span onClick={increament} className="text-gray-500"> &gt;</span>
      <span className="ml-[50px]">PKR 65,000.00</span>
    </p>
  </div>
</div>

<hr className="mt-[100px]" />

<div className="bg-gray-100 mt-[30px] p-4 flex justify-between">
  <span className="">CART SUBTOTAL:</span>
  <span className="">PKR 65,000.00</span>
</div>

<h1 className="mt-4 hover:text-gray-500  font-bold flex justify-center">VIEW AND EDIT CART</h1>
<div className="flex justify-center mt-5">
  <Link to='/ceremonial/ceremonialbag/ceremonialcart/ceremonialcheckout'>
    <button className="w-[300px] h-[50px] border border-black hover:bg-black hover:text-white">
      GO TO CHECKOUT
    </button>
  </Link>
</div>

    </div>
  );
}

export default CeremonialCart;

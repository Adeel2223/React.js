import React from 'react'
import { Link } from 'react-router-dom'
function UnstitchedCart() {
  return (
    <div>
      <div className="flex justify-between p-4">
  <div className="w-[200px] h-[100px] ">
    <img
      src="https://www.junaidjamshed.com/media/catalog/product/2/5/25-3625_1_.jpg?width=436&height=560&canvas=436,560&optimize=medium&bg-color=255,255,255&fit=bounds"
      className="w-[200px] h-[100px]"
      alt=""
    />
  </div>

  <div className="w-[500px]  text-left pl-4">
    <h1 className=" hover:underline hover:text-gray-500">
     BLUE VELVET EMBROIDERED UNSTITCHED 3PC

    </h1>
    <h1 className="text-[15px] mt-2">
      MAKE TO ORDER: <span className="text-gray-500">CUSTOM FIT</span>
    </h1>
    <p className=" mt-5">
      QTY: <span className="text-gray-500">&lt; 1 &gt;</span>
    </p>
     <div className='flex justify-evenly mt-3 ml-[20px] ' >
                <h1 className='text-red-500'>PKR 14,392.00</h1>
            <h1 className='line-through text-black-500 ml-[10px]'> PKR 14,392.00</h1>
              </div>
  </div>
</div>

<hr className="mt-3" />

<div className="bg-gray-100 mt-[180px] p-4 flex justify-between">
  <span className="">CART SUBTOTAL:</span>
  <span className="">PKR 65,000.00</span>
</div>

<h1 className="mt-4 hover:text-gray-500 flex justify-center">VIEW AND EDIT CART</h1>
<div className="flex justify-center mt-4 ">
  <Link to='/unstitched/unstitchedbag/unstitchedcart/unstitchedcheckout'>
    <button className="w-[300px] h-[50px] border border-black hover:bg-black hover:text-white">
      GO TO CHECKOUT
    </button>
  </Link>
</div>
    </div>
  )
}

export default UnstitchedCart

import React from "react";

import Navbar from "./Navbar";
import Footer from "./Footer";
import Section2 from "./Section2";
import { Link } from "react-router-dom";
import Section1 from "./Section1";

function Header() {

  
  
  return (
    <>
      <div>
        <Navbar />
        <Section1/>
        <Section2 />
        <div>
          <h1 className="text-left ml-[75px] text-5xl font-bold mt-[50px]">
            Featured Collections
          </h1>
          <div className="w-[1200px] h-[550px] bg-orange-100 mx-auto mt-5 flex justify-evenly pt-5 ">
            <div className="w-[270px]">
              <Link to="/ceremonial">
              <img 
                src="https://www.junaidjamshed.com/media/wysiwyg/featured30.jpg"
                alt="Ceremonial"
              ></img>

              <h1 className="text-1xl font-bold mb-[10px]">
                Ceremonial Collection
              </h1> 
              <p >Discover the allure of our Ceremonial collection.</p>
              </Link>
            </div>
            <div className="w-[270px]">
              <Link to='unstitched'>
              <img
                src="https://www.junaidjamshed.com/media/wysiwyg/featured27.jpg"
                alt=""
              ></img>
              <h1 className="text-1xl font-bold mb-[10px]">
                Unstitched Collection
              </h1>
              <p>New unstitched styles just dropped!</p>
            </Link>
            </div>
            <div className="w-[270px]">
              <img
                src="https://www.junaidjamshed.com/media/wysiwyg/featured28.jpg"
                alt=""
              ></img>
              <h1 className="text-1xl font-bold mb-[10px]">
                Like Father Like Son
              </h1>
              <p>Shine together in style – just you and your little guy.</p>
            </div>
            <div className="w-[270px]">
              <img
                src="https://www.junaidjamshed.com/media/wysiwyg/featured29.jpg"
                alt=""
              ></img>
              <h1 className="text-1xl font-bold mb-[10px]">Ready to Wear</h1>
              <p>Shine together in style – just you and your little guy.</p>
            </div>
          </div>
        </div>

        <div>
          <h1 className="text-4xl mt-[70px] mb-[50px] text font-bold flex justify-center">
            Watch And Buy!
          </h1>
          <div className="w-[1200px] h-[550px] mt-5 flex justify-evenly pt-5 ">
            <div className="w-[270px]">
              <video
                src="https://whatmore-brand-video-assets-720p.b-cdn.net/jj_STRDV9JQR3C/1080p_68c5cb48-769c-4294-b45d-25980e432520.mp4"
                autoPlay
                muted="autoplay"
              ></video>
            </div>
            <div className="w-[270px]">
              <video
                src="https://whatmore-brand-video-assets-720p.b-cdn.net/jj_STRDV9JQR3C/1080p_59fb6ca2-e1c5-400b-9abc-553b9754cbb2.mp4"
                autoPlay
                muted="autoplay"
              ></video>
            </div>
          </div>
        </div>

        <div className="h-[400px]">
          <h1 className="text-left ml-[80px] text-3xl mt-[30px] text font-bold">
            Shop By Women Category
          </h1>
          <div className="w-[1200px] h-[550px] mx-auto mt-5 flex justify-evenly pt-5 ">
            <div className="w-[250px]">
              <img
                src="https://www.junaidjamshed.com/media/wysiwyg/vol3b-43.jpg"
                alt=""
              ></img>
              <h1 className="hover:text-gray-400 mt-[10px]">UNSTITCHED</h1>
            </div>
            <div className="w-[250px]">
              <img
                src="https://www.junaidjamshed.com/media/wysiwyg/vol3b-40.jpg"
                alt=""
              ></img>
              <h1 className="hover:text-gray-400 mt-[10px]">STITCHED</h1>
            </div>
            <div className="w-[250px]">
              <img
                src="https://www.junaidjamshed.com/media/wysiwyg/vol3b-44.jpg"
                alt=""
              ></img>
              <h1 className="hover:text-gray-400 mt-[10px]">KURTI</h1>
            </div>
            <div className="w-[250px]">
              <img
                src="https://www.junaidjamshed.com/media/wysiwyg/vol3b-42.jpg"
                alt=""
              ></img>
              <h1 className="hover:text-gray-400 mt-[10px]">BAGS</h1>
            </div>
          </div>
        </div>

        <div className="h-[400px]">
          <h1 className="text-left ml-[80px] text-3xl mt-[30px] text font-bold">
            Shop By Men Category
          </h1>
          <div className="w-[1200px] h-[550px] mx-auto mt-5 flex justify-evenly pt-5 ">
            <div className="w-[250px]">
              <img
                src="https://www.junaidjamshed.com/media/wysiwyg/vol3b-4.jpg"
                alt=""
              ></img>
              <h1 className="hover:text-gray-400 mt-[10px]">KAMEEZ SHALWAR</h1>
            </div>
            <div className="w-[250px]">
              <img
                src="https://www.junaidjamshed.com/media/wysiwyg/mid05.jpg"
                alt=""
              ></img>
              <h1 className="hover:text-gray-400 mt-[10px]">KURTA</h1>
            </div>
            <div className="w-[250px]">
              <img
                src="https://www.junaidjamshed.com/media/wysiwyg/vol3b-21.jpg"
                alt=""
              ></img>
              <h1 className="hover:text-gray-400 mt-[10px]">WAISCOAT</h1>
            </div>
            <div className="w-[250px]">
              <img
                src="https://www.junaidjamshed.com/media/wysiwyg/vol3b-38.jpg"
                alt=""
              ></img>
              <h1 className="hover:text-gray-400 mt-[10px]">GROOMS SHERWANI</h1>
            </div>
          </div>
        </div>
        <div className="h-[400px]">
          <h1 className="text-left ml-[80px] text-3xl mt-[30px] text font-bold">
            Shop By Fragrances & Cosmetics
          </h1>
          <div className="w-[1200px] h-[550px] mx-auto mt-5 flex justify-evenly pt-5 ">
            <div className="w-[250px]">
              <img
                src="https://www.junaidjamshed.com/media/wysiwyg/vol3b-32.jpg"
                alt=""
              ></img>
              <h1 className="hover:text-gray-400 mt-[10px]">MEN FRAGRANCE</h1>
            </div>
            <div className="w-[250px]">
              <img
                src="https://www.junaidjamshed.com/media/wysiwyg/vol3b-31.jpg"
                alt=""
              ></img>
              <h1 className="hover:text-gray-400 mt-[10px]">
                WOMEN FREAGRANCE
              </h1>
            </div>
            <div className="w-[250px]">
              <img
                src="https://www.junaidjamshed.com/media/wysiwyg/vol3b-33.jpg"
                alt=""
              ></img>
              <h1 className="hover:text-gray-400 mt-[10px]">COSMETICS</h1>
            </div>
            <div className="w-[250px]">
              <img
                src="https://www.junaidjamshed.com/media/wysiwyg/jj-theme-8.jpg"
                alt=""
              ></img>
              <h1 className="hover:text-gray-400  mt-[10px]">SKIN CARE</h1>
            </div>
          </div>
        </div>
        <div className="h-[400px]">
          <h1 className="text-left ml-[80px] text-3xl mt-[30px] text font-bold">
            Shop By BOYS & GIRLS CATEGORY
          </h1>
          <div className="w-[1200px] h-[550px] mx-auto mt-5 flex justify-evenly pt-5 ">
            <div className="w-[250px]">
              <img
                src="https://www.junaidjamshed.com/media/wysiwyg/vol3b-26.jpg"
                alt=""
              ></img>
              <h1 className="hover:text-gray-400 mt-[10px]">TEEN GIRLS</h1>
            </div>
            <div className="w-[250px]">
              <img
                src="https://www.junaidjamshed.com/media/wysiwyg/vol3b-23.jpg"
                alt=""
              ></img>
              <h1 className="hover:text-gray-400 mt-[10px]">TEEN BOYS</h1>
            </div>
            <div className="w-[250px]">
              <img
                src="https://www.junaidjamshed.com/media/wysiwyg/vol3b-27.jpg"
                alt=""
              ></img>
              <h1 className="hover:text-gray-400 mt-[10px]">KIDS GIRLS</h1>
            </div>
            <div className="w-[250px]">
              <img
                src="https://www.junaidjamshed.com/media/wysiwyg/vol3b-24.jpg"
                alt=""
              ></img>
              <h1 className="hover:text-gray-400  mt-[10px]">KIDS BOYS</h1>
            </div>
          </div>
        </div>

        <div>
          <h1 className="text-left ml-[80px] text-3xl mt-[30px] text font-bold">
            Skincare
          </h1>
          <video
            src="https://www.junaidjamshed.com/media/weltpixel/owlcarouselslider/videos/LA-Protection-2025-web.mp4"
            autoPlay
            muted="auoplay"
          ></video>
        </div>
        <Footer />
      </div>
    </>
  );
}

export default Header;

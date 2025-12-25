import React from "react"; 
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Header";
import Ceremonial from "./Ceremonial";
import CeremonialBag from "./CeremonialBag";
import CeremonialCart from './CeremonialCart';
import CeremonialCheckout from'./CeremonialCheckout';
import Unstitched from "./Unstitched";
import UnstitchedBag from "./UnstitchedBag";
import UnstitchedCart from "./UnstitchedCart";
import UnstitchedCheckout from "./UnstitchedCheckout";
import Navbar from "./Navbar";



function App() {
  return (
    <Router>
    
      <Routes>
          <Route path="/" element={<Header />} />
        <Route path="/header" element={<Header />} />
        <Route path="navbar/header" element={<Navbar />}/>
        <Route path="/ceremonial" element={<Ceremonial />} />
           <Route path="/ceremonial/ceremonialbag" element={<CeremonialBag />}/>
           <Route path="/ceremonial/ceremonialbag/ceremonialcart" element={<CeremonialCart />}/>
           <Route path="/ceremonial/ceremonialbag/ceremonialcart/ceremonialcheckout" element={<CeremonialCheckout />}/>
           <Route path="/unstitched" element={<Unstitched />} />
           <Route path="/unstitched/unstitchedbag" element={<UnstitchedBag />} />
           <Route path="/unstitched/unstitchedbag/unstitchedcart" element={<UnstitchedCart />} />
             <Route path="/unstitched/unstitchedbag/unstitchedcart/unstitchedcheckout" element={<UnstitchedCheckout />} />
      </Routes>
    </Router>
   
  );
}

export default App;

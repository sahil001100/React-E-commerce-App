import { BroserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Product from "./pages/Product";

import './App.css'

function App() {
 

  return (
    <>
      <BroserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<Product />} />
        </Routes>
      </BroserRouter>
    </>
  )
}

export default App

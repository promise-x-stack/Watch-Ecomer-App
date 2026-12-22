import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home/Home";
import Auth from "./Pages/Auth/Auth";
import Collection from "./Pages/Collections/Collection";
import Shop from "./Pages/Shop/Shop";
import Contact from "./Pages/Contact/Contact";
import About from "./Pages/About/About";

function App(): React.JSX.Element {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/auth/*" element={<Auth />} />
        <Route path="/shop/*" element={<Shop />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
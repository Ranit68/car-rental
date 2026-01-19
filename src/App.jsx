import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Brands from "./components/Brands";
import Steps from "./components/Steps";
import FeaturedCars from "./components/FeaturedCars";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Cars from "./pages/Cars";
import Services from "./pages/Services"; // ✅ ADD THIS

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* HOME */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Brands />
              <Steps />
              <FeaturedCars />
              <Reviews />
              <Contact />
            </>
          }
        />

        <Route path="/cars" element={<Cars />} />

        <Route path="/services" element={<Services />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;

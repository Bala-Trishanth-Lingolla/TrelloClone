import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import HeroSection from "./pages/HeroSection";
import Planning from "./pages/Planning";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Landing />} />

        <Route path="/login" element={<Login />} />

        <Route path="/boards" element={<HeroSection />} />

        <Route path="/planning/:id" element={<Planning />} />

      </Routes>
    </BrowserRouter>

   
  );
}

export default App;
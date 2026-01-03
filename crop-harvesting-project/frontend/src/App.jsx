import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import IdentifyCrop from "./pages/IdentifyCrop";
import CropDetails from "./pages/CropDetails";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/identify" element={<IdentifyCrop />} />
        <Route path="/crop/:name" element={<CropDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

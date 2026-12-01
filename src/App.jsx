import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
//
import Home from "./pages/Home.jsx";
import Produk from "./pages/Produk.jsx";
import Kontak from "./pages/Kontak.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/produk" element={<Produk />} />
        <Route path="/kontak" element={<Kontak />} />
      </Routes>
      <Footer />
    </>
  );
}

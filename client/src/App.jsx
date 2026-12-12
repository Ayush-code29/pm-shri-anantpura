
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Facilities from "./pages/Facilities";
import Gallery from "./components/Gallery";
import OurStaff from "./components/OurStaff";
import Academics from "./pages/Academics";
import Footer from "./components/Footer";
import Contact from "./pages/Contact";
function Home() {
  return (
    <>
      <Hero />
      <About />
      <Facilities />
      <Gallery />
      <OurStaff />
    </>
  );
}

function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#f7f6f1] px-5 text-center">
      <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#9b7949]">
        Error 404
      </p>

      <h1 className="mt-4 font-serif text-4xl font-semibold text-[#294b3b]">
        Page Not Found
      </h1>

      <p className="mt-3 text-sm text-[#777d75]">
        The page you are looking for does not exist.
      </p>

      <a
        href="/"
        className="mt-7 bg-[#294b3b] px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-[#1c382c]"
      >
        Back to Home
      </a>
    </main>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer/>
    </>
  );
}

export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop        from "./components/ScrollToTop";
import Navbar             from "./components/Navbar";
import Footer             from "./components/Footer";

/* ── page components (each just renders Navbar + one section) ── */
import HeroSection    from "./components/HeroSection";
import AboutUs        from "./components/AboutUs";
import Academics      from "./components/Academics";
import Admissions     from "./components/Admission";
import Activities     from "./components/Activities";
import Infrastructure from "./components/Infrastructure";
import Gallery        from "./components/Gallery";
import Notices        from "./components/Notices";
import Contact        from "./components/Contact";

/* ── thin page wrappers ── */
function Page({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/"               element={<Page><HeroSection /></Page>}    />
        <Route path="/about"          element={<Page><AboutUs /></Page>}         />
        <Route path="/academics"      element={<Page><Academics /></Page>}       />
        <Route path="/admissions"     element={<Page><Admissions /></Page>}      />
        <Route path="/activities"     element={<Page><Activities /></Page>}      />
        <Route path="/infrastructure" element={<Page><Infrastructure /></Page>}  />
        <Route path="/gallery"        element={<Page><Gallery /></Page>}         />
        <Route path="/notices"        element={<Page><Notices /></Page>}         />
        <Route path="/contact"        element={<Page><Contact /></Page>}         />
        {/* fallback */}
        <Route path="*"               element={<Page><HeroSection /></Page>}    />
      </Routes>
    </BrowserRouter>
  );
}
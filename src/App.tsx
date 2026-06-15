import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import CV from "./pages/CV";
import Parcel from "./pages/projects/Parcel";
import Halo from "./pages/projects/Halo";
import Babilou from "./pages/projects/Babilou";
import Cedhys from "./pages/projects/Cedhys";
import Digilityx from "./pages/projects/Digilityx";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cv" element={<CV />} />
        <Route path="/projets/parcel" element={<Parcel />} />
        <Route path="/projets/halo" element={<Halo />} />
        <Route path="/projets/babilou" element={<Babilou />} />
        <Route path="/projets/cedhys" element={<Cedhys />} />
        <Route path="/projets/digilityx" element={<Digilityx />} />
      </Routes>
    </>
  );
}

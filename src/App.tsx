import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Modalidades from "./pages/Modalidades";
import Planos from "./pages/Planos";
import Agendar from "./pages/Agendar";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import PreAtendimentoFunil from "./components/PreAtendimentoFunil";
import { ShiftProvider } from "./context/ShiftContext";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <HelmetProvider>
      <ShiftProvider>
        <Router>
          <ScrollToTop />
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/sobre" element={<About />} />
                <Route path="/modalidades" element={<Modalidades />} />
                <Route path="/planos" element={<Planos />} />
                <Route path="/agendar" element={<Agendar />} />
                <Route path="/privacidade" element={<Privacy />} />
                <Route path="/termos" element={<Terms />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </main>
            <Footer />
            <PreAtendimentoFunil />
          </div>
        </Router>
      </ShiftProvider>
    </HelmetProvider>
  );
}

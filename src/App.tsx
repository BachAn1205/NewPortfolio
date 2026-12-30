import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { startVfMotion } from "./components/vf/VfMotion";
import { Navigation } from "./components/layout/Navigation";
import { Footer } from "./components/layout/Footer";
import { AppReviewWidget } from "./components/review/AppReviewWidget";
import { HomePage } from "./pages/HomePage";
import { WorkPage } from "./pages/WorkPage";
import { LabPage } from "./pages/LabPage";
import { CinemaPage } from "./pages/CinemaPage";
import { HonorsPage } from "./pages/HonorsPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { LegalPage } from "./pages/LegalPage";
import { NotFoundPage } from "./pages/NotFoundPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  useEffect(() => {
    startVfMotion();
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#050506] text-[#E9E7E2]">
        <Navigation />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/work/:slug" element={<ProjectDetailPage />} />
            <Route path="/projects" element={<WorkPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/cinema" element={<CinemaPage />} />
            <Route path="/honors" element={<HonorsPage />} />
            <Route path="/lab" element={<LabPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/legal" element={<LegalPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <AppReviewWidget />
      </div>
    </BrowserRouter>
  );
}

export default App;

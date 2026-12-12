import { lazy, Suspense, useEffect } from "react";
import { useLocation } from "react-router";
import { Hero } from "../components/site/Hero";
import { About } from "../components/site/About";
import { PosterPopup } from "../components/site/Poster";
import { useSearch } from "../components/site/PublicLayout";
const Documentation = lazy(() => import("../components/site/Documentation").then((m) => ({ default: m.Documentation })));
const Kalender = lazy(() => import("../components/site/Kalender").then((m) => ({ default: m.Kalender })));
const JakartaAnniversary = lazy(() => import("../components/site/JakartaAnniversary").then((m) => ({ default: m.JakartaAnniversary })));
const PhotoGallery = lazy(() => import("../components/site/PhotoGallery").then((m) => ({ default: m.PhotoGallery })));
const VideoGallery = lazy(() => import("../components/site/VideoGallery").then((m) => ({ default: m.VideoGallery })));
const FinancialReports = lazy(() => import("../components/site/FinancialReports").then((m) => ({ default: m.FinancialReports })));
const Articles = lazy(() => import("../components/site/Articles").then((m) => ({ default: m.Articles })));
const Donors = lazy(() => import("../components/site/Donors").then((m) => ({ default: m.Donors })));
const Comments = lazy(() => import("../components/site/Comments").then((m) => ({ default: m.Comments })));
const Contact = lazy(() => import("../components/site/Contact").then((m) => ({ default: m.Contact })));
const PosterSection = lazy(() => import("../components/site/Poster").then((m) => ({ default: m.PosterSection })));

export function HomePage() {
  const openSearch = useSearch();
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      // Section di bawah dimuat belakangan (lazy), jadi coba beberapa kali sampai elemennya ada.
      let tries = 0;
      const id = setInterval(() => {
        const el = document.querySelector(location.hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
          clearInterval(id);
        } else if (++tries > 20) clearInterval(id);
      }, 150);
      return () => clearInterval(id);
    }
  }, [location]);

  return (
    <>
      <PosterPopup />
      <Hero />
      <About />
      <Suspense fallback={<div className="min-h-screen" />}>
      <Documentation onSearch={openSearch} />
      <Kalender />
      <JakartaAnniversary />
      <PhotoGallery />
      <PosterSection />
      <VideoGallery />
      <FinancialReports />
      <Articles />
      <Donors />
      <Comments />
      <Contact />
      </Suspense>
    </>
  );
}

import { useEffect } from "react";
import "./App.css";
import Header from "@/sections/Header";
import Footer from "@/sections/Footer";
import { useHashRoute } from "@/lib/router";
import HomePage from "@/pages/HomePage";
import AboutPage from "@/pages/AboutPage";
import ServicesPage from "@/pages/ServicesPage";
import SermonsPage from "@/pages/SermonsPage";
import EventsPage from "@/pages/EventsPage";
import BlogPage from "@/pages/BlogPage";
import GivePage from "@/pages/GivePage";
import VisitPage from "@/pages/VisitPage";
import LocationsPage from "@/pages/LocationsPage";
import ContactPage from "@/pages/ContactPage";
import NotFoundPage from "@/pages/NotFoundPage";

function App() {
  const routePath = useHashRoute();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [routePath]);

  const isHome = routePath === "/";

  const page = (() => {
    switch (routePath) {
      case "/":
        return <HomePage />;
      case "/about":
        return <AboutPage />;
      case "/services":
        return <ServicesPage />;
      case "/sermons":
        return <SermonsPage />;
      case "/locations":
        return <LocationsPage />;
      case "/events":
        return <EventsPage />;
      case "/blog":
        return <BlogPage />;
      case "/give":
        return <GivePage />;
      case "/visit":
        return <VisitPage />;
      case "/contact":
        return <ContactPage />;
      default:
        return <NotFoundPage />;
    }
  })();

  return (
    <div className="min-h-screen">
      <Header transparentOnTop={isHome} currentPath={routePath} />
      <main className={isHome ? undefined : "pt-16 md:pt-20"}>{page}</main>
      <Footer />
    </div>
  );
}

export default App;

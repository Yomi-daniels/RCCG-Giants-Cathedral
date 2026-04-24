import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import { useScrollProgress } from "@/hooks/useScrollAnimation";
import { toHashHref } from "@/lib/router";

const navLinks = [
  { label: "About us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Sermons", to: "/sermons" },
  { label: "Events", to: "/events" },
  { label: "Give", to: "/give" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

export default function Header({
  transparentOnTop = true,
  currentPath = "/",
}: {
  transparentOnTop?: boolean;
  currentPath?: string;
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const scrollProgress = useScrollProgress();
  const isSolidHeader = isScrolled || !transparentOnTop;
  const logoSrc = isSolidHeader
    ? "/RCCG-GC-2_black_trimmed.png"
    : "/RCCG-GC-2-white_trimmed.png";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isSolidHeader
            ? "bg-white/95 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}
      >
        {/* Scroll Progress Bar */}
        <div
          className="absolute bottom-0 left-0 h-0.5 bg-church-green transition-all duration-100"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
          <div className="flex items-center justify-between h-16 md:h-20 ">
            {/* Logo */}
            <a
              href={toHashHref("/")}
              className="z-10 flex items-center bg-transparent"
            >
              <Image
                src={logoSrc}
                alt="RCCG Giants Cathedral"
                loading="eager"
                className="h-11 w-auto sm:h-12 md:h-14 bg-transparent"
                width="980"
                height="394"
              />
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navLinks.map((link) => {
                const isActive = currentPath === link.to;

                return (
                  <a
                    key={link.label}
                    href={toHashHref(link.to)}
                    onClick={handleNavClick}
                    className={`text-sm font-medium transition-all hover:text-church-green relative group ${
                      isActive
                        ? "text-church-green"
                        : isSolidHeader
                          ? "text-gray-700"
                          : "text-white/90"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 bg-church-green transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Button
                asChild
                className="bg-church-green hover:bg-church-green-dark text-white px-4 xl:px-6 transition-all hover:scale-105"
              >
                <a href={toHashHref("/visit")}>Plan a Visit</a>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 z-50 relative"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              <div className="relative w-6 h-6">
                <span
                  className={`absolute left-0 w-6 h-0.5 transition-all duration-300 ${
                    isSolidHeader || isMobileMenuOpen
                      ? "bg-church-dark"
                      : "bg-white"
                  } ${isMobileMenuOpen ? "top-3 rotate-45" : "top-1"}`}
                />
                <span
                  className={`absolute left-0 top-3 w-6 h-0.5 transition-all duration-300 ${
                    isSolidHeader || isMobileMenuOpen
                      ? "bg-church-dark"
                      : "bg-white"
                  } ${isMobileMenuOpen ? "opacity-0" : "opacity-100"}`}
                />
                <span
                  className={`absolute left-0 w-6 h-0.5 transition-all duration-300 ${
                    isSolidHeader || isMobileMenuOpen
                      ? "bg-church-dark"
                      : "bg-white"
                  } ${isMobileMenuOpen ? "top-3 -rotate-45" : "top-5"}`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Menu Panel */}
        <nav
          className={`absolute top-0 right-0 w-full max-w-sm h-full bg-white shadow-2xl transform transition-transform duration-500 ease-out ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="pt-24 pb-8 px-6 h-full overflow-y-auto">
            <div className="space-y-1">
              {navLinks.map((link, index) => {
                const isActive = currentPath === link.to;

                return (
                  <a
                    key={link.label}
                    href={toHashHref(link.to)}
                    onClick={handleNavClick}
                    className={`block py-4 px-4 text-lg font-medium rounded-xl transition-all transform hover:translate-x-2 ${
                      isActive
                        ? "bg-church-cream text-church-green"
                        : "text-church-dark hover:bg-church-cream hover:text-church-green"
                    }`}
                    style={{
                      animationDelay: `${index * 50}ms`,
                      opacity: isMobileMenuOpen ? 1 : 0,
                      transform: isMobileMenuOpen
                        ? "translateX(0)"
                        : "translateX(20px)",
                      transition: `all 0.3s ease ${index * 50}ms`,
                    }}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>

            <div className="mt-8 pt-8 border-t">
              <Button
                asChild
                className="w-full bg-church-green hover:bg-church-green-dark text-white py-6 text-lg"
              >
                <a href={toHashHref("/visit")} onClick={handleNavClick}>
                  Plan a Visit
                </a>
              </Button>

              <div className="mt-6 text-center">
                <p className="text-sm text-gray-500">
                  Sunday Service: 10:30 AM
                </p>
                <p className="text-sm text-gray-500">London, Ontario</p>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}

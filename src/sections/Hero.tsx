import { Button } from "@/components/ui/button";

export default function Hero() {
  const isLoaded = true;

  const scrollToContent = () => {
    const nextSection = document.getElementById("ticker");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="Church interior"
          className="w-full h-full object-cover scale-110"
          style={{
            animation: isLoaded ? "slowZoom 20s ease-out forwards" : "none",
          }}
        />
        {/* Dark Overlay with gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-1">
        {/* Welcome text */}
        <p
          className={` text-[14px] font-medium max-sm:text-sm tracking-[2%] leading-[24px] uppercase mb-2  transition-all duration-700 text-[#1ACFB0] ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Welcome to RCCG Giants Cathedral
        </p>

        {/* Main Heading */}
        <h1
          className={`font-display text-[96px] max-sm:text-4xl leading-[104px] text-white font-bold mb-4  transition-all duration-700 delay-100 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Home of All-
          <br />
          Round Giants
        </h1>

        {/* Subtitle */}
        <p
          className={`text-white/80 text-[18px] max-w-2xl mx-auto mb-8  px-4 transition-all duration-700 delay-200 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Join a community of believers, experience powerful worship, and grow
          spiritually
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 transition-all duration-700 delay-300 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <Button
            size="lg"
            className="w-full sm:w-auto bg-church-green hover:bg-church-green-dark text-white px-6 md:px-8 py-5 md:py-6 text-sm md:text-base font-medium transition-all hover:scale-105 hover:shadow-lg hover:shadow-church-green/30"
          >
            Plan a Visit
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto border-white text-white hover:bg-white/10 px-6 md:px-8 py-5 md:py-6 text-sm md:text-base font-medium bg-transparent transition-all hover:scale-105"
          >
            Watch Live
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto border-white text-white hover:bg-white/10 px-6 md:px-8 py-5 md:py-6 text-sm md:text-base font-medium bg-transparent transition-all hover:scale-105"
          >
            Give Online
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToContent}
        className={`absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 hover:text-white transition-all cursor-pointer group ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
        style={{ transitionDelay: "500ms" }}
      >
        <span className="text-xs tracking-wider">Scroll</span>
        <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center p-1">
          <div className="w-1.5 h-2.5 bg-current rounded-full animate-bounce" />
        </div>
      </button>

      <style>{`
        @keyframes slowZoom {
          from { transform: scale(1.1); }
          to { transform: scale(1); }
        }
      `}</style>
    </section>
  );
}

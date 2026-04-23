import Hero from "@/sections/Hero";
import InfoTicker from "@/sections/InfoTicker";
import QuickLinks from "@/sections/QuickLinks";
import DailyDevotion from "@/sections/DailyDevotion";
import About from "@/sections/About";
import Services from "@/sections/Services";
import PlanVisit from "@/sections/PlanVisit";
import Sermons from "@/sections/Sermons";
import Events from "@/sections/Events";
import Give from "@/sections/Give";

export default function HomePage() {
  return (
    <>
      <Hero />
      <InfoTicker />
      <QuickLinks />
      <DailyDevotion />
      <About />
      <Services />
      <PlanVisit />
      <Sermons />
      <Events />
      <Give />
    </>
  );
}


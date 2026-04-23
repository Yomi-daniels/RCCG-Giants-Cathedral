import * as React from "react";
import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  MapPin,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { toHashHref } from "@/lib/router";
import { cn } from "@/lib/utils";

const marqueeItems = [
  "New Here? Plan Your Visit",
  "Sunday Service • 10:30 AM",
  "London • Sarnia • Tillsonburg • St. Thomas",
  "Midweek Bible Study • Wednesday 7PM",
  "Encounter Night • Monthly Program",
  "Prayer Meeting • Fridays",
] as const;

const weeklyService = {
  eyebrow: "Every Sunday",
  title: "Sunday",
  accentTitle: "Worship Service",
  schedule: "10:30 AM — 12:00 noon",
  description:
    "Our main weekly gathering brings the entire family together for powerful praise, Spirit-filled worship, and a life-changing message from the Word of God. This is the heartbeat of Giants Cathedral where giants are made, week after week.",
  bullets: [
    "Live worship with our music team",
    "Powerful Bible-based message",
    "Kids programs running simultaneously",
    "Warm fellowship after service",
  ],
  image: "/about-worship.jpg",
} as const;

const supportingServices = [
  {
    number: "02",
    title: "Bible Study",
    schedule: "Wednesdays • 7:00 - 8:00 PM",
    description:
      "A midweek deep dive into God's Word equipping you for everyday living and spiritual growth.",
    highlighted: false,
  },
  {
    number: "03",
    title: "Prayer Meeting",
    schedule: "Fridays • 10:30 AM",
    description:
      "Corporate prayer that moves mountains. Come press into God's presence with the family.",
    highlighted: true,
  },
  {
    number: "04",
    title: "Encounter Night",
    schedule: "Monthly • Date Announced",
    description:
      "A special monthly program for deep spiritual encounters, healing, and supernatural breakthroughs.",
    highlighted: false,
  },
] as const;

const specialProgramDetails = [
  {
    icon: Clock3,
    text: "Saturday • 7:00 PM — approximately 2 hours",
  },
  {
    icon: MapPin,
    text: "London HQ • London, Ontario",
  },
  {
    icon: BadgeCheck,
    text: "Free Entry • All are welcome • No registration required",
  },
] as const;

function RevealSection({
  children,
  className,
  ...props
}: React.ComponentProps<"section">) {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>({
    threshold: 0.08,
  });

  return (
    <section
      ref={ref}
      className={cn(
        "transition-all duration-700",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}

export default function ServicesPage() {
  const encounterCalendarUrl =
    "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Encounter+Night+-+Giants+Cathedral&details=Monthly+special+service+at+Giants+Cathedral&location=London%2C+Ontario";

  const scrollToServices = () => {
    const section = document.getElementById("regular-services");
    section?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="bg-white">
      <section className="bg-white">
        <div className="relative min-h-[560px] overflow-hidden bg-[#0a2621] lg:min-h-[690px]">
          <img
            src="/sermon-2.jpg"
            alt="Congregation worshipping during a service"
            className="absolute inset-0 h-full w-full scale-[1.08] object-cover object-[74%_48%] blur-[2.5px] brightness-[0.5] saturate-[0.82]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,38,33,1)_0%,rgba(10,38,33,0.985)_35%,rgba(10,38,33,0.95)_48%,rgba(10,38,33,0.84)_62%,rgba(10,38,33,0.52)_76%,rgba(10,38,33,0.18)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_88%_10%,rgba(136,183,77,0.14),transparent_18%),radial-gradient(circle_at_79%_12%,rgba(188,82,83,0.12),transparent_20%)]" />

          <div className="relative mx-auto flex min-h-[560px] w-full max-w-7xl items-center px-6 py-16 sm:px-10 md:px-14 lg:min-h-[690px] lg:px-16 lg:py-20 xl:px-20">
            <div className="max-w-[620px]">
              <p className="font-condensed text-[13px] font-bold uppercase tracking-[0.12em] text-[#16c8ae]">
                First Time Here?
              </p>
              <h1 className="mt-6 font-display text-[4.15rem] font-bold leading-[0.9] tracking-[-0.055em] text-white sm:text-[5.35rem] lg:text-[6.4rem] xl:text-[6.8rem]">
                Where Faith
                <br />
                Comes Alive
              </h1>
              <p className="mt-9 max-w-[610px] text-[1.04rem] leading-[1.9] text-white/40 lg:max-w-[590px]">
                Come as you are. Leave transformed. Every service at Giants
                Cathedral is designed to connect you with God, with community,
                and with your purpose.
              </p>

              <div className="mt-12 flex flex-wrap gap-4">
                <Button
                  asChild
                  className="h-[58px] rounded-[14px] bg-[#1db39b] px-8 text-[1.02rem] font-medium text-white hover:bg-[#179b86]"
                >
                  <a href={toHashHref("/visit")}>
                    Plan Your Visit
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>

                <Button
                  variant="outline"
                  className="h-[58px] rounded-[14px] border-white/55 bg-transparent px-8 text-[1.02rem] font-medium text-white hover:bg-white/8 hover:text-white"
                  onClick={scrollToServices}
                >
                  View All Services
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden bg-[#1a8b74] py-4">
          <div className="flex animate-ticker whitespace-nowrap">
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <div
                key={`${item}-${index}`}
                className="font-condensed inline-flex items-center text-[17px] font-medium uppercase tracking-[0.08em] text-white"
              >
                <span className="px-5 md:px-8">{item}</span>
                <span className="text-[#f4b23a]">•</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RevealSection
        id="regular-services"
        className="bg-[#eef8f4] py-16 md:py-20 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <div>
              <p className="font-condensed text-[14px] font-bold uppercase tracking-[0.14em] text-[#18b49a]">
                Weekly Gatherings
              </p>
              <h2 className="mt-4 font-display text-[48px] font-bold leading-[56px] tracking-[-4%] text-[#0b241f] max-sm:text-[3.2rem]">
                Our Regular
                <br />
                <span className="text-[#1db39b]">Services</span>
              </h2>
            </div>

            <p className="max-w-[620px] justify-self-end text-[1.1rem] leading-[1.7] text-[#6d7e79]">
              Four consistent gatherings every week, across all our branches. No
              registration needed. Just show up.
            </p>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-[0.84fr_1.16fr] lg:items-start lg:gap-16">
            <div className="relative overflow-hidden rounded-[30px] shadow-[0_24px_70px_rgba(11,36,31,0.14)]">
              <div className="absolute left-9 top-8 z-10 font-display text-[4rem] font-bold leading-none text-[#19b69b]">
                01
              </div>
              <img
                src={weeklyService.image}
                alt="Sunday worship service"
                className="aspect-[4/5] w-full object-cover object-center"
              />
              <a
                href="https://www.google.com/maps/search/?api=1&query=RCCG%20Giants%20Cathedral%20London%20Ontario"
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-6 left-6 inline-flex items-center gap-3 rounded-2xl bg-[#102723] px-5 py-4 text-white shadow-lg transition-colors hover:bg-[#16322c]"
              >
                <MapPin className="h-4 w-4" />
                <span className="text-lg font-medium">View on Google Maps</span>
              </a>
            </div>

            <div className="lg:pt-10">
              <p className="font-condensed text-[14px] font-bold uppercase tracking-[0.14em] text-[#18b49a]">
                {weeklyService.eyebrow}
              </p>
              <h3 className="mt-5 font-display text-[48px] font-bold leading-[56px] tracking-[-4%] text-[#0b241f]">
                {weeklyService.title}
                <br />
                <span className="text-[#1db39b]">
                  {weeklyService.accentTitle}
                </span>
              </h3>
              <p className="mt-6 font-display text-[22px] font-bold leading-none text-[#dc951c]">
                {weeklyService.schedule}
              </p>
              <p className="mt-7 max-w-[760px] text-[14px] leading-[1.85] text-[#687a75]">
                {weeklyService.description}
              </p>

              <ul className="mt-8 space-y-5">
                {weeklyService.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-4 text-[#667975]"
                  >
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[#1db39b]" />
                    <span className="text-[14px] leading-[1.7]">{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <Button
                  asChild
                  className="h-14 rounded-xl bg-[#1db39b] px-8 text-base text-[14px] font-medium text-white hover:bg-[#179b86]"
                >
                  <a href={toHashHref("/visit")}>
                    Join This Sunday
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {supportingServices.map((service) => (
              <article
                key={service.title}
                className={cn(
                  "min-h-[330px] p-8 shadow-[0_20px_55px_rgba(11,36,31,0.08)]",
                  service.highlighted
                    ? "bg-[#1b8d76] border-t-[#1ACFB0] border-t-[4px]"
                    : "bg-[#0b241f]",
                )}
              >
                <div
                  className={cn(
                    "font-display text-[22px] font-bold leading-none",
                    service.highlighted ? "text-white/85" : "text-[#14d0b2]",
                  )}
                >
                  {service.number}-
                </div>

                <h3 className="mt-10 font-display text-[22px] font-bold leading-tight text-white">
                  {service.title}
                </h3>

                <div
                  className={cn(
                    "mt-8 h-px w-full",
                    service.highlighted ? "bg-white/35" : "bg-[#1aa68f]",
                  )}
                />
                <p
                  className={cn(
                    "font-condensed mt-4 text-[16px] font-medium uppercase tracking-[0.08em]",
                    service.highlighted ? "text-white/80" : "text-[#16d1b5]",
                  )}
                >
                  {service.schedule}
                </p>
                <div
                  className={cn(
                    "mt-3 h-px w-full",
                    service.highlighted ? "bg-white/35" : "bg-[#1aa68f]",
                  )}
                />

                <p
                  className={cn(
                    "mt-10 text-[1.05rem] leading-[1.85]",
                    service.highlighted ? "text-white" : "text-[#606A68]",
                  )}
                >
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </RevealSection>

      <RevealSection className="bg-[#fff7e8] py-16 md:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <p className="font-condensed text-[14px] font-bold uppercase tracking-[0.14em] text-[#df9423]">
                Beyond The Weekly
              </p>
              <h2 className="mt-2 font-display text-[48px] font-bold leading-[56px] tracking-[-4%] text-[#0b241f] max-sm:text-[3.2rem]">
                Special <span className="text-[#df9423]">Programs</span>
              </h2>
            </div>

            <p className="max-w-[640px] justify-self-end text-[1.1rem] leading-[1.7] text-[#6d7e79]">
              Throughout the year, Giants Cathedral hosts powerful special
              programs and seasonal services that go deeper than a regular
              gathering.
            </p>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-[0.84fr_1.16fr] lg:items-start lg:gap-16">
            <div className="relative overflow-hidden rounded-[30px] shadow-[0_24px_70px_rgba(11,36,31,0.12)]">
              <div className="absolute left-7 top-7 z-10 rounded-xl bg-[#ffe39b] px-4 py-3 font-condensed text-[15px] font-bold uppercase tracking-[0.08em] text-[#925e18]">
                Featured Event
              </div>
              <img
                src="/about-worship.jpg"
                alt="Encounter Night worship gathering"
                className="aspect-[4/5] w-full object-cover object-center"
              />
              <div className="absolute bottom-6 left-6 rounded-[20px] bg-[#102723] px-4 py-4 text-white">
                <div className="font-display text-[2.6rem] font-bold leading-none">
                  2ND
                </div>
                <div className="font-condensed text-[15px] font-bold uppercase tracking-[0.1em] text-white/80">
                  SAT
                </div>
              </div>
            </div>

            <div className="lg:pt-10">
              <p className="font-condensed text-[14px] font-bold uppercase tracking-[0.14em] text-[#b5862f]">
                Monthly Special
              </p>
              <h3 className="mt-2 font-display text-[48px] font-bold leading-[56px] tracking-[-4%] text-[#0b241f]">
                Encounter <span className="text-[#1db39b]">Night</span>
              </h3>
              <p className="mt-7 max-w-[760px] text-[14px] leading-[26px] text-[#687a75]">
                A powerful monthly gathering set apart for deep spiritual
                encounters, healing, prophetic ministry, and supernatural
                breakthrough. This is not your average service. Come expecting a
                personal encounter with God.
              </p>

              <div className="mt-8 space-y-5">
                {specialProgramDetails.map((item) => (
                  <div key={item.text} className="flex items-center gap-5">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C8E8E2] text-[#0D1F1C]">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <span className="text-[14px] leading-[26px] text-[#606A68]">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <Button
                  asChild
                  className="h-14 rounded-xl bg-[#1db39b] px-8 text-base font-medium text-white hover:bg-[#179b86]"
                >
                  <a href={toHashHref("/visit")}>Plan Your Visit</a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-14 rounded-xl border-[#1db39b] bg-transparent px-8 text-base font-medium text-[#1db39b] hover:bg-[#1db39b]/5"
                >
                  <a 
                    href={encounterCalendarUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                  
                    Add To Calendar
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      <section className="bg-[#f6de97] py-16 md:py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <blockquote className="font-display text-[48px] italic leading-[56px] tracking-[-4%] text-[#915b18] max-sm:text-[1.8rem] ">
            "Each of you should give what you have decided in your heart to
            give, not reluctantly or under compulsion, for God loves a cheerful
            giver."
          </blockquote>
          <p className="mt-8 font-display text-[1.7rem] font-bold uppercase tracking-[0.03em] text-[#915b18]">
            2 Corinthians 9:7
          </p>
        </div>
      </section>
    </div>
  );
}

import * as React from "react";
import {
  Accessibility,
  ArrowRight,
  CalendarDays,
  Car,
  Mail,
  MapPin,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { toHashHref } from "@/lib/router";
import { cn } from "@/lib/utils";

const branchTabs = [
  {
    label: "London",
    type: "Headquarters",
    targetId: "london-campus",
    featured: true,
  },
  {
    label: "Sarnia",
    type: "Branch",
    targetId: "sarnia-card",
    featured: false,
  },
  {
    label: "Tillsonburg",
    type: "Branch",
    targetId: "tillsonburg-card",
    featured: false,
  },
  {
    label: "St. Thomas",
    type: "Branch",
    targetId: "st-thomas-card",
    featured: false,
  },
] as const;

const locationToolbarTabs = [
  "ALL EVENTS",
  "WEEKLY",
  "MONTHLY",
  "SPECIAL",
  "YOUTH & KIDS",
] as const;

const londonServiceTags = [
  "Sun • 10:30 AM",
  "Wed • 7:00 PM",
  "Fri • 7:00 PM",
  "Encounter Night • Monthly",
] as const;

const londonDetails = [
  {
    icon: CalendarDays,
    title: "Service Times",
    tags: londonServiceTags,
  },
  {
    icon: Car,
    title: "Parking",
    emphasis: "Free parking available",
    supporting: "Accessible spaces clearly marked · Arrive by 10:15 AM on Sundays",
  },
  {
    icon: Mail,
    title: "Contact",
    emphasis: "info@giantscathedralrccg.ca",
  },
  {
    icon: Accessibility,
    title: "Accessibility",
    emphasis: "Fully wheelchair accessible",
    supporting: "Hearing assistance available on request",
  },
] as const;

const branches = [
  {
    id: "sarnia-card",
    name: "Sarnia",
    region: "Ontario • Canada",
    description: "Serving Sarnia and its surrounding communities.",
    tags: ["Sun • 10:30 AM", "Midweek Service"],
    email: "info@giantscathedralrccg.ca",
    image: "/sermon-1.jpg",
    imageClassName: "object-[52%_26%]",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=RCCG%20Giants%20Cathedral%20Sarnia%20Ontario",
  },
  {
    id: "tillsonburg-card",
    name: "Tillsonburg",
    region: "Ontario • Canada",
    description: "Serving Tillsonburg and the Oxford County region.",
    tags: ["Sun • 10:30 AM", "Midweek Service"],
    email: "info@giantscathedralrccg.ca",
    image: "/sermon-1.jpg",
    imageClassName: "object-[46%_28%]",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=RCCG%20Giants%20Cathedral%20Tillsonburg%20Ontario",
  },
  {
    id: "st-thomas-card",
    name: "St. Thomas",
    region: "Ontario • Canada",
    description: "Serving St. Thomas and Elgin County communities.",
    tags: ["Sun • 10:30 AM", "Midweek Service"],
    email: "info@giantscathedralrccg.ca",
    image: "/sermon-1.jpg",
    imageClassName: "object-[58%_24%]",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=RCCG%20Giants%20Cathedral%20St.%20Thomas%20Ontario",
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

export default function LocationsPage() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="bg-white">
      <section className="bg-white">
        <div className="grid min-h-[560px] lg:min-h-[680px] lg:grid-cols-[58%_42%]">
          <div className="relative overflow-hidden bg-[#0c2320]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(43,168,145,0.08),transparent_42%)]" />
            <div className="absolute inset-y-0 right-0 hidden w-40 bg-gradient-to-l from-[#0c2320] via-[#0c2320]/96 to-transparent lg:block" />

            <div className="relative flex h-full items-center">
              <div className="w-full px-6 py-16 sm:px-10 md:px-14 md:py-20 lg:px-16 xl:px-24">
                <div className="max-w-[720px]">
                  <p className="font-condensed text-[14px] font-bold uppercase tracking-[0.14em] text-[#c9a14b]">
                    SUPPORT THE VISION
                  </p>
                  <h1 className="mt-2 font-display text-[96px] font-bold leading-[104px] tracking-[0%] text-white max-sm:text-[3rem] lg:text-[6.05rem] max-sm:leading-[47px] ">
                    One Mission.
                    <br />
                    <span className="text-[#d89a21]">Many Cities</span>
                  </h1>
                  <p className="mt-8 max-w-[620px] text-[18px] leading-[1.9] text-[#606A68] ">
                    From London to Sarnia, Tillsonburg, and St. Thomas, the
                    Giants Cathedral family gathers with the same spirit, same
                    teaching, and the same warm welcome.
                  </p>

                  <div className="mt-14 flex flex-wrap gap-x-8 gap-y-5">
                    {branchTabs.map((branch) => (
                      <button
                        key={branch.label}
                        type="button"
                        onClick={() => scrollToSection(branch.targetId)}
                        className="group text-left"
                      >
                        <div
                          className={cn(
                            "font-display text-[2rem] font-bold leading-none tracking-[-0.04em] transition-colors sm:text-[2.35rem]",
                            branch.featured
                              ? "text-[#d89a21]"
                              : "text-white group-hover:text-[#0A7A64]",
                          )}
                        >
                          {branch.label}
                        </div>
                        <div
                          className={cn(
                            "font-condensed mt-2 text-[13px] font-semibold uppercase tracking-[0.14em]",
                            branch.featured
                              ? "text-white/35"
                              : "text-[#0A7A64]",
                          )}
                        >
                          {branch.type}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative min-h-[320px] overflow-hidden lg:min-h-[680px]">
            <img
              src="/hero-bg.jpg"
              alt="Giants Cathedral main campus"
              className="h-full w-full object-cover object-center brightness-[0.36] saturate-[0.78]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0c2320] via-[#0c2320]/76 via-18% to-[#0c2320]/10" />
          </div>
        </div>
      </section>

      <section className="border-y border-[#d7e1dd] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <div className="flex min-w-max items-center">
              {locationToolbarTabs.map((tab, index) => (
                <a
                  key={tab}
                  href={toHashHref("/services")}
                  className={cn(
                    "relative px-4 py-4 font-condensed text-[12px] font-bold uppercase tracking-[0.12em] transition-colors sm:px-5 sm:text-[13px]",
                    index === 0
                      ? "text-[#63bdae]"
                      : "text-[#5d6663] hover:text-[#63bdae]",
                    index > 0 &&
                      "before:absolute before:left-0 before:top-1/2 before:h-8 before:w-px before:-translate-y-1/2 before:bg-[#d9e2de]",
                    index === 0 &&
                      "after:absolute after:bottom-0 after:left-4 after:right-4 after:h-[3px] after:rounded-full after:bg-[#63bdae] sm:after:left-5 sm:after:right-5",
                  )}
                >
                  {tab}
                </a>
              ))}
            </div>
          </div>

          <Button
            asChild
            className="h-12 rounded-[14px] bg-[#76c8b8] px-7 text-base font-medium text-white hover:bg-[#63bdae] lg:shrink-0"
          >
            <a href={toHashHref("/visit")}>Plan Your Visit</a>
          </Button>
        </div>
      </section>

      <RevealSection
        id="london-campus"
        className="bg-[#f5fffd] py-16 md:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-stretch lg:gap-[4.5rem]">
            <div className="relative min-h-[480px] overflow-hidden rounded-[22px] shadow-[0_24px_70px_rgba(12,35,32,0.12)] sm:min-h-[560px] lg:h-full lg:min-h-0 lg:max-w-[430px]">
              <span className="absolute left-5 top-5 z-10 rounded-[7px] bg-[#dcc07f] px-3 py-2 font-condensed text-[11px] font-bold uppercase tracking-[0.14em] text-[#78531a]">
                Headquarters
              </span>
              <img
                src="/about-worship.jpg"
                alt="People worshipping at Giants Cathedral London"
                className="h-full w-full object-cover object-center"
              />
              <a
                href="https://www.google.com/maps/search/?api=1&query=RCCG%20Giants%20Cathedral%20London%20Ontario"
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-5 left-5 inline-flex items-center gap-3 rounded-[14px] bg-[#152c27] px-5 py-3.5 text-white shadow-lg transition-colors hover:bg-[#1c3832]"
              >
                <MapPin className="h-4 w-4" />
                <span className="text-[15px] font-medium">
                  View on Google Maps
                </span>
              </a>
            </div>

            <div className="max-w-[560px] lg:pt-7">
              <p className="font-condensed text-[13px] font-bold uppercase tracking-[0.14em] text-[#63b9a8]">
                Main Campus
              </p>
              <h2 className="mt-4 font-display text-[3.45rem] font-bold leading-[0.92] tracking-[-0.055em] text-[#142824] sm:text-[4.25rem]">
                London, <span className="text-[#5bb7a4]">Ontario</span>
              </h2>
              <p className="mt-6 max-w-[680px] text-[1.02rem] leading-[1.9] text-[#6f7d79]">
                Our founding parish and administrative headquarters for all
                Giants Cathedral branches.
              </p>

              <div className="mt-8 space-y-7">
                {londonDetails.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.title} className="flex items-start gap-4">
                      <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C8E8E2] text-[#0D1F1C]">
                        <Icon className="h-[18px] w-[18px]" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-condensed text-[14px] font-semibold uppercase tracking-[0.14em] text-[#63b9a8]">
                          {item.title}
                        </p>

                        {"tags" in item ? (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-[6px] bg-[#C8E8E2] px-3 py-2 font-condensed text-[14px] font-semibold uppercase tracking-[0.1em] text-[#0A7A64]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <>
                            <p className="mt-1.5 text-[1.05rem] font-semibold leading-[1.45] text-[#253935]">
                              {item.emphasis}
                            </p>
                            {"supporting" in item ? (
                              <p className="mt-1 text-[0.98rem] leading-[1.7] text-[#84908c]">
                                {item.supporting}
                              </p>
                            ) : null}
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-10 flex flex-wrap gap-5">
                <Button
                  asChild
                  className="h-12 rounded-[10px] bg-[#58b8a5] px-8 text-[0.98rem] font-medium text-white hover:bg-[#48a592]"
                >
                  <a href={toHashHref("/visit")}>Plan Your Visit</a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-12 rounded-[10px] border-[#7fcabc] bg-transparent px-8 text-[0.98rem] font-medium text-[#58b8a5] shadow-none hover:bg-[#edf9f6] hover:text-[#48a592]"
                >
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=RCCG%20Giants%20Cathedral%20London%20Ontario"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Get Directions
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      <RevealSection className="bg-white py-16 md:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <p className="font-condensed text-[14px] font-bold uppercase tracking-[0.14em] text-[#1eb299]">
                Our Branches
              </p>
              <h2 className="mt-4 font-display text-[3.4rem] font-bold leading-[0.92] tracking-[-0.05em] text-[#0b241f] sm:text-[4.1rem]">
                More Locations
                <br />
                <span className="text-[#48b89f]">Near You</span>
              </h2>
            </div>

            <p className="max-w-[620px] justify-self-end text-[1.08rem] leading-[1.78] text-[#6d7e79]">
              Each branch carries the full Giants Cathedral family experience:
              the same Spirit, the same teaching, and the same warmth. Find your
              home.
            </p>
          </div>

          <div className="mt-14 grid gap-7 lg:grid-cols-3">
            {branches.map((branch) => (
              <article
                key={branch.id}
                id={branch.id}
                className="overflow-hidden border border-[#dbe7e3] bg-white shadow-[0_18px_45px_rgba(12,35,32,0.06)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative">
                  <img
                    src={branch.image}
                    alt={`${branch.name} branch worship moment`}
                    className={cn(
                      "aspect-[10/7] w-full object-cover",
                      branch.imageClassName,
                    )}
                  />
                  <span className="absolute left-4 top-4 rounded-md bg-[#20b197] px-2.5 py-1.5 font-condensed text-[12px] font-bold uppercase tracking-[0.14em] text-white">
                    Branch
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="font-display text-[2rem] font-bold leading-none text-[#24312d]">
                    {branch.name}
                  </h3>
                  <p className="mt-3 font-condensed text-[13px] font-semibold uppercase tracking-[0.12em] text-[#78bfb0]">
                    {branch.region}
                  </p>
                  <p className="mt-3 text-[0.98rem] leading-[1.75] text-[#687872]">
                    {branch.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {branch.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm bg-[#C8E8E2] px-2.5 py-2 font-condensed text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0A7A64]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#e6efec] pt-4">
                    <a
                      href={branch.directionsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 font-condensed text-[13px] font-bold uppercase tracking-[0.12em] text-[#27aa93] transition-colors hover:text-[#188875]"
                    >
                      Get Directions
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                    <span className="text-[13px] text-[#8b9793]">
                      {branch.email}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </RevealSection>

      <RevealSection className="bg-[#dff5f0] py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-8">
          <div>
            <p className="font-condensed text-[14px] font-bold uppercase tracking-[0.14em] text-[#1eb299]">
              Find Us
            </p>
            <h2 className="mt-4 font-display text-[3.2rem] font-bold leading-[0.94] tracking-[-0.05em] text-[#1b312d] sm:text-[4rem]">
              Ready to
              <br />
              Find Your Home?
            </h2>
          </div>

          <div className="max-w-[640px] justify-self-end">
            <p className="text-[1.08rem] leading-[1.85] text-[#6b7b76]">
              No matter which branch you walk into, you will be welcomed with
              warmth, seated with care, and surrounded by a family that expects
              you to come exactly as you are.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                asChild
                className="h-14 rounded-xl bg-[#28b49c] px-8 text-base font-medium text-white hover:bg-[#219d88]"
              >
                <a href={toHashHref("/visit")}>Plan Your Visit</a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-14 rounded-xl border-[#8ad5c4] bg-transparent px-8 text-base font-medium text-[#2a8b79] hover:bg-white/50"
              >
                <a href={toHashHref("/services")}>See Our Services</a>
              </Button>
            </div>
          </div>
        </div>
      </RevealSection>
    </div>
  );
}

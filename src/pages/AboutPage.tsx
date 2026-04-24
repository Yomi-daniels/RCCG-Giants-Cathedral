import * as React from "react";
import { BookOpen, Flame, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { toHashHref } from "@/lib/router";
import { cn } from "@/lib/utils";

const storyMilestones = [
  {
    label: "Est.",
    title: "London HQ Founded",
    description:
      "Giants Cathedral was planted in London, Ontario as a parish of the Redeemed Christian Church of God, with a clear mandate to reach the city and surrounding region.",
  },
  {
    label: "+1 yr",
    title: "Sarnia Branch Opens",
    description:
      "The vision expanded beyond London as the Sarnia branch was established, bringing the Giants Cathedral family to a new city.",
  },
  {
    label: "+2 yr",
    title: "Tillsonburg & St. Thomas",
    description:
      "Two more branches opened, establishing Giants Cathedral as a regional church family across four communities in Southwestern Ontario.",
  },
  {
    label: "Today",
    title: "A Growing Family",
    description:
      "With four locations, weekly services, Encounter Nights, and a thriving online presence, Giants Cathedral continues to grow in faith, influence, and impact.",
  },
] as const;

const foundationStatements = [
  {
    eyebrow: "Our Mission",
    title: "Awakening the Giant Within Every Person",
    description:
      "Giants Cathedral exists to be a home of all-round giants: a place where every person walks through our doors, discovers purpose, and is equipped to live it fully.",
    accent: "border-[#56b7a3]",
  },
  {
    eyebrow: "Our Vision",
    title: "A Church That Transforms Communities",
    description:
      "We envision a thriving, multicultural church family that raises leaders, strengthens homes, and sends servant-hearted believers into every sphere of society.",
    accent: "border-[#d8a24c]",
  },
  {
    eyebrow: "Our Mandate",
    title: "Making Disciples Who Make Disciples",
    description:
      "We are committed to biblical teaching, spiritual formation, prayer, and practical service so that transformed lives become a testimony in every city we touch.",
    accent: "border-[#56b7a3]",
  },
] as const;

const pillars = [
  {
    number: "01",
    title: "Awakened",
    icon: Flame,
    description:
      "We ignite the God-given potential lying dormant in every person through the transforming power of the Holy Spirit, the Word of God, and Spirit-filled worship.",
    verse:
      '"Before I formed you in the womb I knew you, before you were born I set you apart." - Jeremiah 1:5',
    featured: false,
  },
  {
    number: "02",
    title: "Sharpened",
    icon: BookOpen,
    description:
      "We develop and sharpen every member through consistent Bible teaching, discipleship, mentorship, and community so faith grows deeper and stronger.",
    verse:
      '"As iron sharpens iron, so one person sharpens another." - Proverbs 27:17',
    featured: true,
  },
  {
    number: "03",
    title: "Deployed",
    icon: Send,
    description:
      "We send awakened, sharpened giants into the world to serve families, careers, communities, and nations with courage, compassion, and conviction.",
    verse:
      '"You are the light of the world. A town built on a hill cannot be hidden." - Matthew 5:14',
    featured: false,
  },
] as const;

const leadershipCards = [
  {
    name: "Pastor Ezekiel",
    role: "Youth & Young Adults Pastor",
    description:
      "Leads the next generation of giants through youth ministry, discipleship, and practical mentoring.",
    image: "/about-worship.jpg",
    imageClassName: "object-[45%_20%]",
  },
  {
    name: "Pastor Esther",
    role: "Pastor, Care & Follow-Up",
    description:
      "Coordinates care pathways, small groups, and first-time guest integration across the church family.",
    image: "/plan-visit.jpg",
    imageClassName: "object-center",
  },
  {
    name: "Pastor Deborah",
    role: "Pastor, Family Life",
    description:
      "Serves families through pastoral care, leadership development, and community-building initiatives.",
    image: "/hero-bg.jpg",
    imageClassName: "object-center",
  },
] as const;

const globalStats = [
  {
    value: "1952",
    label: "Year RCCG was founded in Nigeria",
  },
  {
    value: "190+",
    label: "Nations with RCCG presence worldwide",
  },
  {
    value: "6",
    label: "Continents where RCCG is established",
  },
  {
    value: "Global",
    label: "Annual Holy Ghost Congress and conventions",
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

export default function AboutPage() {
  const scrollToLeadership = () => {
    const leadershipSection = document.getElementById("about-leadership");
    leadershipSection?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="bg-white">
      <section className="bg-white">
        <div className="grid min-h-[560px] lg:min-h-[760px] lg:grid-cols-[58%_42%]">
          <div className="relative overflow-hidden bg-[#0c2320]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(53,157,132,0.08),transparent_42%)]" />
            <div className="absolute inset-y-0 right-0 hidden w-40 bg-gradient-to-l from-[#0c2320] via-[#0c2320]/96 to-transparent lg:block" />

            <div className="relative flex h-full items-center">
              <div className="w-full px-6 py-16 sm:px-10 md:px-14 md:py-20 lg:px-16 xl:px-24">
                <div className="max-w-[680px]">
                  <p className="font-condensed text-[14px] font-bold tracking-[2%] leading-[24px] text-[#C8E8E2] uppercase">
                    Who We Are
                  </p>
                  <h1 className="mt-3 font-display font-bold text-[96px] max-sm:text-[56px] max-sm:leading-[64px] leading-[104px] tracking-[0] text-white ">
                    Built to
                    <br />
                    Raise <span className="text-[#d89a21]">Giants</span>
                  </h1>
                  <p className="mt-8 max-w-[680px] text-lg leading-[1.85] text-white/40 sm:text-[1.12rem]">
                    We are a Spirit-filled, multicultural family in the heart of
                    Ontario united by an unshakable belief that God has placed a
                    giant inside every person.
                  </p>
                  <div className="mt-12 flex flex-wrap gap-5">
                    <Button
                      asChild
                      className="h-14 rounded-xl bg-[#25b39a] px-7 text-base text-white hover:bg-[#1d9e87]"
                    >
                      <a href={toHashHref("/visit")}>Join Us Sunday</a>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-14 rounded-xl border-white/65 bg-transparent px-7 text-base text-white hover:bg-white/8 hover:text-white"
                      onClick={scrollToLeadership}
                    >
                      Meet The Team
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative min-h-[340px] lg:min-h-[760px]">
            <img
              src="/about-worship.jpg"
              alt="People worshipping together at Giants Cathedral"
              className="h-full w-full object-cover object-[68%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0c2320] via-[#0c2320]/68 via-18% to-transparent" />
          </div>
        </div>
      </section>

      <RevealSection className="bg-[#C8E8E2] py-16 md:py-20 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-condensed text-[14px] font-bold tracking-[2%] leading-[24px] text-[#48b39e] uppercase">
              Our Story
            </p>
            <h2 className="mt-4 font-display font-bold text-[48px] leading-[56px] tracking-[-4%] text-church-dark max-sm:text-5xl">
              How Giants Cathedral
              <br />
              <span className="text-[#48b39e]">Came to Be</span>
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-sm leading-[28px] text-[#4d6660] max-sm:text-base">
              Giants Cathedral was planted in London, Ontario with a bold
              vision: to build a church that would serve not just a
              congregation, but an entire region. What began as a small,
              faith-filled gathering has grown into a multi-branch community
              spanning Southwestern Ontario, with a heart for the nations and a
              mandate to raise all-round giants for God&apos;s kingdom.
            </p>
          </div>

          <div className="mt-12 space-y-6">
            {storyMilestones.map((milestone) => (
              <div
                key={milestone.title}
                className="grid gap-3 border-b border-[#bdded4] pb-5 md:grid-cols-[90px_1fr]"
              >
                <div className="font-display  text-[#2b7f6f] font-bold leading-[32px] text-[22px] tracking-[2%] ">
                  {milestone.label}
                </div>
                <div>
                  <h3 className="font-semibold text-church-dark">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#58706a]">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      <RevealSection className="bg-white py-16 md:py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.15fr] lg:gap-14">
            <div>
              <p className="font-condensed text-[14px] font-bold tracking-[2%] leading-[24px] text-[#48b39e] uppercase">
                Our Foundation
              </p>
              <h2 className="mt-4 font-display font-bold text-[48px] leading-[56px] tracking-[-4%] text-church-dark max-sm:text-5xl">
                What Drives
                <br />
                <span className="text-[#48b39e]">
                  Everything <span className="text-black">We Do</span>
                </span>
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-7 text-[#5f7370] sm:text-base">
                Our mission and vision are not just statements on a wall. They
                shape every service, every decision, and every life we touch.
                This is why Giants Cathedral exists.
              </p>

              <div className="mt-10 max-w-md border-l-4 bg-[#dff1ea] p-6 border-l-[#0FA88A]">
                <p className="font-display text-2xl italic leading-8 text-[#2d7a6a]">
                  &quot;I can do all things through Christ who strengthens
                  me.&quot;
                </p>
                <p className="font-condensed mt-4 text-[11px] font-semibold tracking-[0.12em] text-[#49a591] uppercase">
                  Philippians 4:13
                </p>
              </div>
            </div>

            <div className="space-y-7">
              {foundationStatements.map((statement) => (
                <article
                  key={statement.title}
                  className={cn("border-t-4 bg-white pt-5", statement.accent)}
                >
                  <p className="font-condensed text-[14px] font-bold tracking-[0.16em] text-[#74bbad] uppercase">
                    {statement.eyebrow}
                  </p>
                  <h3 className="mt-3 font-display text-[32px] font-semibold leading-[40px] tracking-[-2%] text-church-dark">
                    {statement.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-[#5e7470] sm:text-base">
                    {statement.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      <RevealSection className="bg-[#0f241f] py-16 md:py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="font-condensed text-[11px] font-bold tracking-[0.18em] text-[#51b19e] uppercase">
              The Three Pillars
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-[-0.04em] text-white sm:text-5xl">
              How We <span className="text-[#58b8a3]">Operate</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-0 lg:grid-cols-3">
            {pillars.map((pillar) => (
              <article
                key={pillar.title}
                className={cn(
                  "p-7 text-white",
                  pillar.featured
                    ? "bg-[#0A7A64] text-white border-t-[#1ACFB0] border-t-[4px] shadow-[0_25px_60px_rgba(0,0,0,0.18)]"
                    : "bg-[#142d28]",
                )}
              >
                <div className="text-4xl font-display text-white/90">
                  {pillar.number}
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <pillar.icon className="h-4 w-4" />
                  <h3 className="font-display text-2xl font-semibold">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-5 text-sm leading-7 text-white/72">
                  {pillar.description}
                </p>
                <p className="mt-6 font-display border-t-white/30 pt-2 border-t text-sm italic leading-6 text-white/78">
                  {pillar.verse}
                </p>
              </article>
            ))}
          </div>
        </div>
      </RevealSection>

      <RevealSection
        id="about-leadership"
        className="bg-[#C8E8E2] py-16 md:py-20 lg:py-24"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-condensed text-[14px] font-medium tracking-[2%] leading-[24px] text-[#0FA88A] uppercase">
              Meet The Team
            </p>
            <h2 className="mt-2 font-display font-bold text-[48px] leading-[56px] tracking-[-4%] text-church-dark max-sm:text-5xl">
              Our <span className="text-[#48b39e]">Leadership</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#5c746e] sm:text-base">
              Giants Cathedral is led by servant-hearted leaders who are
              passionate about people, the Word, and seeing lives transformed
              for God&apos;s glory.
            </p>
          </div>

          <div className="mt-12 overflow-hidden rounded-[28px] bg-white shadow-[0_24px_64px_rgba(11,32,28,0.12)]">
            <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
              <div className="min-h-[360px] border-b border-[#d8ebe4] lg:min-h-[440px] lg:border-b-0 lg:border-r">
                <img
                  src="/sermon-featured.jpg"
                  alt="Senior pastor preaching from the pulpit"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="px-7 py-8 sm:px-10 sm:py-10 lg:px-12">
                <p className="font-condensed text-[11px] font-bold tracking-[0.16em] text-[#4cb59f] uppercase">
                  Senior Pastor & Founder
                </p>
                <h3 className="mt-3 font-display font-semibold text-4xl leading-tight tracking-[-0.04em] text-church-dark">
                  Pastor Gilbert
                </h3>
                <p className="mt-4 text-sm font-medium text-[#5c746e]">
                  Senior Pastor · Giants Cathedral, Ontario
                </p>
                <p className="mt-6 text-sm leading-7 text-[#5d736e] sm:text-base">
                  Pastor Gilbert is the founding pastor of Giants Cathedral,
                  carrying a burning vision to build a church that produces
                  all-round champions for God. With a deep love for the Word, a
                  heart for people, and an unrelenting faith in God&apos;s
                  ability to raise giants from any background, he continues to
                  lead this house into impact across Southwestern Ontario.
                </p>

                <div className="mt-8 border-l-4 border-[#58b8a3] bg-[#eef8f4] px-5 py-4">
                  <p className="font-display text-lg italic leading-8 text-[#3a8778]">
                    &quot;Every person who walks through our doors carries a
                    giant destiny. Our job is simply to help them find it.&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {leadershipCards.map((leader) => (
              <article
                key={leader.name}
                className="overflow-hidden bg-white shadow-[0_18px_48px_rgba(11,32,28,0.08)]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className={cn(
                      "h-full w-full object-cover transition-transform duration-500 hover:scale-105",
                      leader.imageClassName,
                    )}
                  />
                </div>
                <div className="px-5 py-5">
                  <h3 className="font-display text-2xl font-bold leading-tight text-church-dark">
                    {leader.name}
                  </h3>
                  <p className="font-condensed mt-2 text-[11px] font-bold tracking-[0.16em] text-[#4db19d] uppercase">
                    {leader.role}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[#627873]">
                    {leader.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </RevealSection>

      <RevealSection className="bg-white py-16 md:py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-[0.95fr_0.95fr] lg:gap-14">
            <div>
              <p className="font-condensed text-[11px] font-bold tracking-[0.18em] text-[#48b39e] uppercase">
                Our Global Family
              </p>
              <h2 className="mt-4 font-display font-bold text-[48px] leading-[56px] tracking-[-4%] text-church-dark sm:text-5xl">
                Part of Something
                <br />
                <span className="text-[#48b39e]">Much Bigger</span>
              </h2>
              <p className="mt-6 text-sm leading-7 text-[#0A7A64] sm:text-base">
                Giants Cathedral is a proud parish of the Redeemed Christian
                Church of God, one of the fastest-growing and most widely
                distributed church families in the world. Being part of RCCG
                means this local house carries the weight of a global mission, a
                global family, and a global future.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {globalStats.map((stat) => (
                  <div
                    key={stat.value}
                    className="border border-[#d4e7e1] bg-[#C8E8E2] border-l-[#0FA88A] border-l-4 p-5"
                  >
                    <div className="font-display text-[32px] font-bold leading-[40px] tracking-[-2%] text-[#2d7a6a]">
                      {stat.value}
                    </div>
                    <p className="mt-3 text-sm leading-7 text-[#0A7A64]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden shadow-[0_26px_72px_rgba(12,35,32,0.12)]">
              <img
                src="/plan-visit.jpg"
                alt="Members of a multicultural church family"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </RevealSection>

      <RevealSection className="bg-[#C8E8E2] py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="font-condensed text-[14px] font-bold tracking-[2%] leading-[24px] text-[#48b39e] uppercase">
                Stay In The Loop
              </p>
              <h2 className="mt-1 font-display text-[48px] leading-[56px] tracking-[-4%] text-church-dark font-semibold">
                Your Story
                <br />
                Starts Here.
              </h2>
            </div>

            <div className="lg:max-w-2xl lg:justify-self-end">
              <p className="text-[18px] leading-[30px] text-[#5c746e] sm:text-base">
                We are a Spirit-filled, multicultural family in the heart of
                Ontario, united by an unshakable belief that God has placed a
                giant inside every person.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  asChild
                  className="bg-[#0FA88A] hover:bg-church-green-dark text-white"
                >
                  <a href={toHashHref("/visit")}>Plan Your Visit</a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-[#0FA88A] bg-transparent text-[#0FA88A] hover:bg-white hover:text-[#0FA88A]"
                >
                  <a href={toHashHref("/services")}>See Our Services</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>
    </div>
  );
}

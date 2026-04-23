import * as React from "react";
import {
  ArrowRight,
  Building2,
  CreditCard,
  DollarSign,
  FileText,
  HandCoins,
  Plus,
  Wallet,
  X,
} from "lucide-react";

import GivePaymentForm from "@/components/GivePaymentForm";
import { Button } from "@/components/ui/button";
import { toHashHref } from "@/lib/router";
import { cn } from "@/lib/utils";

const heroStats = [
  { value: "4+", label: "BRANCHES FUNDED" },
  { value: "100%", label: "GOES TO MINISTRY" },
  { value: "Tax", label: "RECEIPTS AVAILABLE" },
] as const;

const funds = [
  {
    value: "tithe",
    label: "Tithe",
    description: "Supports the ongoing ministry and operations of the church.",
  },
  {
    value: "offering",
    label: "Offering",
    description: "Supports services, outreach, and practical community care.",
  },
  {
    value: "missions",
    label: "Missions",
    description: "Helps resource outreach, evangelism, and kingdom impact.",
  },
  {
    value: "building",
    label: "Building Fund",
    description: "Supports growth, improvements, and ministry infrastructure.",
  },
] as const;

const paymentMethods = [
  {
    id: "apple-google",
    label: "Apple Pay / Google Pay",
    icon: Wallet,
    recommended: true,
  },
  { id: "card", label: "Credit / Debit Card", icon: CreditCard },
  { id: "etransfer", label: "Interac e-Transfer", icon: DollarSign },
] as const;

const impactCards = [
  {
    value: "4",
    title: "Branches Sustained",
    description:
      "Your giving keeps all four Giants Cathedral locations running — London, Sarnia, Tillsonburg, and St. Thomas.",
  },
  {
    value: "190+",
    title: "Nations Reached via RCCG",
    description:
      "Every gift connects you to the global RCCG mission — touching lives across continents through outreach, education, and community support.",
  },
  {
    value: "∞",
    title: "Lives Transformed",
    description:
      "From youth programs to welfare support, your generosity directly funds the work that awakens, sharpens, and deploys giants for God.",
  },
] as const;

const givingMethods = [
  {
    title: "Online",
    icon: CreditCard,
    description:
      "Give securely online anytime using the form above. Credit card, debit, Apple Pay, or Google Pay — fast and easy.",
    note: "AVAILABLE 24/7",
    highlighted: false,
  },
  {
    title: "Interac",
    icon: Building2,
    description:
      "Send directly from your Canadian bank account via Interac e-Transfer to giving@giantscathedralrccg.ca. Auto-deposit enabled.",
    note: "INSTANT NO FEES",
    highlighted: true,
  },
  {
    title: "In Person",
    icon: HandCoins,
    description:
      "Bring cash or cheque to any Sunday service or weekly gathering. Offering envelopes are available at the welcome desk.",
    note: "EVERY SUNDAY",
    highlighted: false,
  },
  {
    title: "By Cheque",
    icon: FileText,
    description:
      'Make cheques payable to "RCCG Giants Cathedral" and mail or drop off at our London HQ. Include your name for a tax receipt.',
    note: "LONDON HQ ADDRESS",
    highlighted: false,
  },
] as const;

const faqItems = [
  {
    id: "register",
    question: "Do I need to register before coming?",
    answer:
      "You don't need to register — you can simply walk in any Sunday at 10:30 AM. However, filling out our Visit RSVP form helps us give you a more personalised welcome and lets us know you're coming.",
  },
  {
    id: "denomination",
    question: "Is there a specific denomination or belief I need to hold?",
    answer:
      "Not at all. Whether you're a lifelong Christian, just exploring faith, or somewhere in between — you are genuinely welcome here. We believe in meeting people where they are.",
  },
  {
    id: "giving",
    question: "Will I be asked to give money?",
    answer:
      "No one is pressured to give. If you're visiting, our hope is simply that you encounter God, feel at home, and get to know the church family at your own pace.",
  },
  {
    id: "family",
    question: "Can I bring my whole family?",
    answer:
      "Absolutely. Giants Cathedral is a church for the whole family, and we love welcoming children, youth, parents, grandparents, and first-time guests together.",
  },
  {
    id: "doubts",
    question: "What if I'm not a Christian or have doubts?",
    answer:
      "You are still welcome. You do not need to have everything figured out before coming. Bring your questions, your doubts, and your curiosity — we're glad to meet you as you are.",
  },
] as const;

export default function GivePage() {
  const [openFaqs, setOpenFaqs] = React.useState<string[]>([
    "register",
    "denomination",
  ]);

  const toggleFaq = (faqId: string) => {
    setOpenFaqs((current) =>
      current.includes(faqId)
        ? current.filter((item) => item !== faqId)
        : [...current, faqId],
    );
  };

  return (
    <div className="bg-white text-[#173632]">
      <section style={{ backgroundColor: "#081F1B" }}>
        <div className="grid min-h-[560px] lg:min-h-[640px] lg:grid-cols-2">
          <div
            className="relative overflow-hidden"
            style={{ backgroundColor: "#081F1B" }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at top left, rgba(38, 177, 153, 0.08), transparent 34%)",
              }}
            />

            <div className="relative flex h-full items-center">
              <div className="w-full px-6 py-16 sm:px-10 md:px-14 lg:px-16 xl:px-20">
                <div className="max-w-[680px]">
                  <p className="font-condensed text-[12px] font-bold uppercase tracking-[0.16em] text-[#E5A00F]">
                    SUPPORT THE VISION
                  </p>
                  <h1 className="mt-5 font-display text-[3.55rem] font-bold leading-[0.88] tracking-[-0.06em] text-white sm:text-[4.8rem] lg:text-[6rem]">
                    Give with a
                    <br />
                    <span className="text-[#E5A00F]">Cheerful Heart</span>
                  </h1>
                  <p className="mt-8 max-w-[640px] text-[18px] leading-[30px] text-[#606A68] lg:text-[1.06rem]">
                    Your generosity fuels our mission to bring hope, healing,
                    and community to our city and beyond. Every gift makes a
                    lasting impact.
                  </p>

                  <div className="mt-14 grid max-w-[560px] grid-cols-3 gap-6 border-t border-white/10 pt-7">
                    {heroStats.map((item) => (
                      <div key={item.label}>
                        <p className="font-display text-[48px] leading-[56px] font-bold tracking-[-4%] text-[#E5A00F] sm:text-[2.45rem]">
                          {item.value}
                        </p>
                        <p className="mt-3 font-condensed text-[14px] font-bold tracking-[2%] leading-[24px] text-[#606A68]">
                          {item.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative min-h-[320px] lg:min-h-[640px]">
            <img
              src="/give-hero.png"
              alt="Hands exchanging a gift during giving"
              className="h-full w-full object-cover object-[64%_center]"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(8, 31, 27, 0.72) 0%, rgba(8, 31, 27, 0.28) 24%, rgba(8, 31, 27, 0.04) 44%, rgba(8, 31, 27, 0.0) 100%)",
              }}
            />
          </div>
        </div>
      </section>

      <section
        className="py-16 md:py-20 lg:py-24"
        style={{ backgroundColor: "#061A17" }}
      >
        <div className="mx-auto max-w-[1180px] px-6 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
            <div className="max-w-[360px]">
              <p className="font-condensed text-[12px] font-bold uppercase tracking-[0.16em] text-[#E5A00F]">
                SUPPORT THE VISION
              </p>
              <h2 className="mt-4 font-display text-[3rem] font-bold leading-[0.92] tracking-[-0.055em] text-white sm:text-[3.75rem]">
                Give with a
                <br />
                <span className="text-[#E5A00F]">Cheerful Heart</span>
              </h2>
              <p className="mt-7 text-[0.98rem] leading-[1.95] text-white/42">
                Your generosity fuels our mission to bring hope, healing, and
                community to our city and beyond. Every gift makes a lasting
                impact.
              </p>
            </div>

            <div className="w-full lg:ml-auto lg:max-w-[720px]">
              <GivePaymentForm
                className="w-full lg:p-10"
                funds={funds}
                paymentMethods={paymentMethods}
                locale="en-CA"
                currency="CAD"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8F2] py-20 md:py-24 lg:py-28">
        <div className="mx-auto max-w-[1180px] px-6 sm:px-8 lg:px-10">
          <div className="max-w-[620px]">
            <p className="font-condensed text-[12px] font-bold uppercase tracking-[0.16em] text-[#28B7A1]">
              WHERE YOUR GIFT GOES
            </p>
            <h2 className="mt-4 font-display text-[3.1rem] font-bold leading-[0.94] tracking-[-0.055em] text-[#16342F] sm:text-[4rem]">
              Your Giving Makes a
              <br />
              <span className="text-[#26B9A3]">Real Difference</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {impactCards.map((item) => (
              <div
                key={item.title}
                className="min-h-[250px] px-6 py-7"
                style={{
                  backgroundColor: "#D8EEEA",
                  borderLeft: "3px solid #1CC2AF",
                }}
              >
                <p className="font-display text-[2.1rem] font-bold leading-none text-[#147B6D]">
                  {item.value}
                </p>
                <h3 className="mt-5 text-[1.04rem] font-semibold text-[#235149]">
                  {item.title}
                </h3>
                <p className="mt-4 text-[0.94rem] leading-[1.9] text-[#4F7E75]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-20 md:py-24 lg:py-28"
        style={{ backgroundColor: "#061A17" }}
      >
        <div className="mx-auto max-w-[1180px] px-6 sm:px-8 lg:px-10">
          <div className="max-w-[620px]">
            <p className="font-condensed text-[12px] font-bold uppercase tracking-[0.16em] text-[#28B7A1]">
              OTHER WAYS TO GIVE
            </p>
            <h2 className="mt-4 font-display text-[3rem] font-bold leading-[0.94] tracking-[-0.055em] text-white sm:text-[4rem]">
              Choose What
              <br />
              Works <span className="text-[#1CC2AF]">Best for You</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-4">
            {givingMethods.map((method) => {
              const Icon = method.icon;

              return (
                <div
                  key={method.title}
                  className="min-h-[310px] border px-6 py-7"
                  style={{
                    backgroundColor: method.highlighted ? "#149A84" : "#0D2723",
                    borderColor: method.highlighted
                      ? "rgba(28,194,175,0.35)"
                      : "rgba(255,255,255,0.06)",
                  }}
                >
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-[4px]"
                    style={{
                      backgroundColor: method.highlighted
                        ? "rgba(255,255,255,0.12)"
                        : "rgba(255,255,255,0.06)",
                    }}
                  >
                    <Icon className="h-4 w-4 text-white" />
                  </div>

                  <h3 className="mt-8 font-display text-[1.9rem] font-bold leading-none text-white">
                    {method.title}
                  </h3>

                  <p
                    className="mt-4 text-[0.92rem] leading-[1.85]"
                    style={{
                      color: method.highlighted
                        ? "rgba(255,255,255,0.88)"
                        : "rgba(255,255,255,0.42)",
                    }}
                  >
                    {method.description}
                  </p>

                  <div
                    className="mt-8 h-px w-full"
                    style={{
                      backgroundColor: method.highlighted
                        ? "rgba(255,255,255,0.35)"
                        : "rgba(255,255,255,0.18)",
                    }}
                  />

                  <p
                    className="mt-4 font-condensed text-[11px] font-bold tracking-[0.16em]"
                    style={{
                      color: method.highlighted ? "#D6FFF7" : "#D4A03D",
                    }}
                  >
                    {method.note}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F4DB96] px-6 py-20 text-center sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[940px]">
          <p className="font-display text-[2.15rem] italic leading-[1.34] tracking-[-0.035em] text-[#935F1A] sm:text-[2.95rem]">
            &quot;Each of you should give what you have decided in your heart to
            give, not reluctantly or under compulsion, for God loves a cheerful
            giver.&quot;
          </p>
          <p className="mt-8 font-condensed text-[15px] font-bold uppercase tracking-[0.14em] text-[#8A6124]">
            2 Corinthians 9:7
          </p>
        </div>
      </section>

      <section className="bg-[#F7F8F2] py-20 md:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-6 sm:px-8 lg:grid-cols-[0.36fr_0.64fr] lg:gap-16 lg:px-10">
          <div className="max-w-[340px]">
            <p className="font-condensed text-[12px] font-bold uppercase tracking-[0.16em] text-[#28B7A1]">
              COMMON QUESTIONS
            </p>
            <h2 className="mt-4 font-display text-[3rem] font-bold leading-[0.94] tracking-[-0.055em] text-[#173632] sm:text-[4rem]">
              Still Have
              <br />
              Questions?
            </h2>
            <p className="mt-6 text-[1rem] leading-[1.9] text-[#788985]">
              Here are answers to the questions first-time visitors ask most. If
              yours isn&apos;t here, just reach out — we&apos;re happy to help.
            </p>

            <Button
              asChild
              className="mt-8 h-12 rounded-[6px] bg-[#25B39D] px-6 text-[0.95rem] font-medium text-white hover:bg-[#1D9B88]"
            >
              <a href={toHashHref("/about")}>
                Learn Our Story
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          <div className="border-t border-[#D0E0DA]">
            {faqItems.map((item) => {
              const isOpen = openFaqs.includes(item.id);

              return (
                <div key={item.id} className="border-b border-[#D0E0DA]">
                  <button
                    type="button"
                    onClick={() => toggleFaq(item.id)}
                    className="flex w-full items-start justify-between gap-4 py-6 text-left"
                    aria-expanded={isOpen}
                  >
                    <div>
                      <h3 className="text-[1rem] font-medium text-[#213733]">
                        {item.question}
                      </h3>
                      {isOpen ? (
                        <p className="mt-3 max-w-[760px] text-[0.95rem] leading-[1.85] text-[#7A8A86]">
                          {item.answer}
                        </p>
                      ) : null}
                    </div>

                    <span
                      className={cn(
                        "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border",
                        isOpen ? "text-[#369F8B]" : "text-[#7B8A86]",
                      )}
                      style={{
                        borderColor: isOpen ? "#7ACDBC" : "#C8D5D0",
                      }}
                    >
                      {isOpen ? (
                        <X className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

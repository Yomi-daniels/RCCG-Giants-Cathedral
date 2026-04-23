import * as React from "react";
import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

type ArticleFilter =
  | "ALL"
  | "FAITH"
  | "PRAYER"
  | "FAMILY"
  | "PURPOSE"
  | "OUTREACH";
type ArticleCategory = Exclude<ArticleFilter, "ALL">;
type ContentTab = "ALL" | "DEVOTIONAL" | "MESSAGES" | "ARTICLES";

type RecentEntry = {
  day: string;
  month: string;
  title: string;
  excerpt: string;
};

type PastorCardItem = {
  category: ArticleCategory;
  title: string;
  description: string;
  date: string;
};

type ArticleCardItem = {
  category: ArticleCategory;
  title: string;
  description: string;
  date: string;
  image: string;
};

const heroCopy = {
  eyebrow: "Words That Build Giants",
  title: "Blog &\nDaily\nDevotionals",
  description:
    "Start every day with the Word. Read the pastor's weekly messages, explore articles on faith and life, and follow Open Heavens daily devotionals.",
};

const featuredDevotional = {
  eyebrow: "Open Heavens - Daily",
  title: "Walking in the Fullness of God's Promise",
  verse:
    '"For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future."',
  reference: "Jeremiah 29:11",
  description:
    "God's promises are not contingent on your circumstances. Today's devotional reminds us that even in seasons of uncertainty, the sovereign God has already planned your victory.",
};

const recentEntries: RecentEntry[] = [
  {
    day: "01",
    month: "APR",
    title: "The Power of Persistent Faith",
    excerpt: 'Hebrews 11:6 - "Without faith it is impossible to please God..."',
  },
  {
    day: "02",
    month: "APR",
    title: "Grace for the Waiting Season",
    excerpt: 'Isaiah 40:31 - "They that wait upon the Lord shall renew..."',
  },
  {
    day: "03",
    month: "APR",
    title: "Strength for Today",
    excerpt: 'Lamentations 3:23 - "Great is Thy faithfulness..."',
  },
  {
    day: "04",
    month: "APR",
    title: "The Joy of Obedience",
    excerpt: 'John 14:15 - "If you love me, keep my commandments."',
  },
  {
    day: "05",
    month: "APR",
    title: "Mercy for a New Morning",
    excerpt: 'Psalm 30:5 - "Weeping may endure for a night..."',
  },
];

const pastorFeature = {
  eyebrow: "Pastor's Weekly Message",
  title: "The Season of the Giant: It's Your Time to Rise",
  meta: "Pastor Grey · March 16, 2026 · 30 mins",
  description:
    "Every giant in Scripture faced a moment when God called them out of obscurity into their assignment. David was not discovered in a palace. He was found in a field. Gideon was not found in an army. He was hiding in a winepress. This week's message is a call to every giant in our congregation: your moment is now.",
};

const pastorCards: PastorCardItem[] = [
  {
    category: "FAITH",
    title: "Five Marks of a Giant Who Is Ready to Be Deployed",
    description:
      "How do you know when God has finished sharpening you and is ready to send you? These five biblical markers will help you discern your readiness for deployment.",
    date: "March 23, 2026",
  },
  {
    category: "PRAYER",
    title: "Why Corporate Prayer Changes Everything",
    description:
      "There are seasons when God has finished sharpening you and is ready to send you. These prayer patterns prepare your spirit for the next instruction.",
    date: "March 23, 2026",
  },
  {
    category: "PURPOSE",
    title: "God Does Not Call the Qualified",
    description:
      "How do you know when God has finished sharpening you and is ready to send you? Grace still finds you before titles do.",
    date: "March 23, 2026",
  },
];

const articleFilters: Array<{ label: string; value: ArticleFilter }> = [
  { label: "All", value: "ALL" },
  { label: "Faith", value: "FAITH" },
  { label: "Prayer", value: "PRAYER" },
  { label: "Family", value: "FAMILY" },
  { label: "Purpose", value: "PURPOSE" },
  { label: "Outreach", value: "OUTREACH" },
];

const articleCards: ArticleCardItem[] = [
  {
    category: "FAITH",
    title: "Five Marks of a Giant Who Is Ready to Be Deployed",
    description:
      "How do you know when God has finished sharpening you and is ready to send you? These five biblical markers will help you discern your readiness for deployment.",
    date: "March 23, 2026",
    image: "/sermon-1.jpg",
  },
  {
    category: "PRAYER",
    title: "Why Corporate Prayer Changes Everything",
    description:
      "Prayer reorders the heart, sharpens discernment, and gives you strength to stand in the day God opens a new door.",
    date: "March 23, 2026",
    image: "/sermon-2.jpg",
  },
  {
    category: "PURPOSE",
    title: "God Does Not Call the Qualified",
    description:
      "Grace reaches people in hidden places, then lifts them into visible assignment with conviction and courage.",
    date: "March 23, 2026",
    image: "/sermon-3.jpg",
  },
  {
    category: "FAMILY",
    title: "Raising Giants at Home",
    description:
      "Healthy discipleship begins around the table. Simple rhythms in the home shape strong faith in children and parents alike.",
    date: "March 20, 2026",
    image: "/about-worship.jpg",
  },
  {
    category: "OUTREACH",
    title: "How to Carry Hope Into Your City",
    description:
      "Outreach becomes powerful when compassion and consistency meet. The city notices when the Church shows up with wisdom and love.",
    date: "March 18, 2026",
    image: "/hero-bg.jpg",
  },
  {
    category: "FAITH",
    title: "Stand Still and See the Salvation of the Lord",
    description:
      "Faith is not inactivity. It is settled confidence. Learn how to hold your ground while God fights for you.",
    date: "March 16, 2026",
    image: "/sermon-featured.jpg",
  },
];

const contentTabs: Array<{
  label: string;
  value: ContentTab;
  sectionId: string;
}> = [
  { label: "All Content", value: "ALL", sectionId: "blog-top" },
  { label: "Open Heavens", value: "DEVOTIONAL", sectionId: "open-heavens" },
  {
    label: "Pastor's Messages",
    value: "MESSAGES",
    sectionId: "pastors-message",
  },
  { label: "Articles", value: "ARTICLES", sectionId: "all-articles" },
];

const categoryStyles: Record<
  ArticleCategory,
  { badge: string; accent: string }
> = {
  FAITH: {
    badge: "bg-[#17b39b] text-white",
    accent: "text-[#17b39b]",
  },
  PRAYER: {
    badge: "bg-[#dd9806] text-white",
    accent: "text-[#dd9806]",
  },
  FAMILY: {
    badge: "bg-[#4ea77f] text-white",
    accent: "text-[#4ea77f]",
  },
  PURPOSE: {
    badge: "bg-[#69716f] text-white",
    accent: "text-[#69716f]",
  },
  OUTREACH: {
    badge: "bg-[#126d68] text-white",
    accent: "text-[#126d68]",
  },
};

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
        isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}

function SectionEyebrow({
  children,
  tone = "green",
}: {
  children: React.ReactNode;
  tone?: "green" | "gold";
}) {
  return (
    <p
      className={cn(
        "font-condensed text-[11px] font-bold uppercase tracking-[0.16em]",
        tone === "green" ? "text-[#26b9a3]" : "text-[#dd9806]",
      )}
    >
      {children}
    </p>
  );
}

function EntryListItem({ entry }: { entry: RecentEntry }) {
  return (
    <article className="grid grid-cols-[56px_1fr] gap-4 border border-[#dce7e2] bg-white px-4 py-4">
      <div className="flex flex-col items-center justify-center rounded-[4px] bg-[#dd9806] px-2 py-2 text-white">
        <span className="font-display text-[1.55rem] font-bold leading-none">
          {entry.day}
        </span>
        <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.14em]">
          {entry.month}
        </span>
      </div>

      <div>
        <h4 className="text-[1rem] font-medium text-[#223934]">
          {entry.title}
        </h4>
        <p className="mt-2 text-[0.88rem] italic leading-[1.7] text-[#83938d]">
          {entry.excerpt}
        </p>
      </div>
    </article>
  );
}

function ArticleCard({
  article,
  ctaLabel = "Read Message",
}: {
  article: ArticleCardItem;
  ctaLabel?: string;
}) {
  const styles = categoryStyles[article.category];

  return (
    <article className="overflow-hidden border border-[#dce7e2] bg-white shadow-[0_10px_28px_rgba(14,38,33,0.03)]">
      <div className="relative h-[220px] overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
        />
        <span
          className={cn(
            "absolute left-4 top-4 rounded-[3px] px-2 py-1 text-[9px] font-bold uppercase tracking-[0.14em]",
            styles.badge,
          )}
        >
          {article.category}
        </span>
      </div>

      <div className="px-4 py-4">
        <h3 className="font-display text-[1.08rem] font-bold leading-[1.35] text-[#203733] sm:text-[1.16rem]">
          {article.title}
        </h3>
        <p className="mt-3 text-[0.92rem] leading-[1.82] text-[#748681]">
          {article.description}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-[#dce7e2] px-4 py-4">
        <p className="text-[0.74rem] font-medium uppercase tracking-[0.08em] text-[#8d9995]">
          {article.date}
        </p>
        <a
          href="#"
          className={cn(
            "inline-flex items-center gap-2 text-[0.76rem] font-bold uppercase tracking-[0.08em]",
            styles.accent,
          )}
        >
          {ctaLabel}
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}

export default function BlogPage() {
  const [activeTab, setActiveTab] = React.useState<ContentTab>("ALL");
  const [activeFilter, setActiveFilter] = React.useState<ArticleFilter>("ALL");
  const [newsletterConsent, setNewsletterConsent] = React.useState(false);
  const [preferences, setPreferences] = React.useState({
    openHeavens: true,
    messages: true,
    articles: true,
  });

  const filteredArticles =
    activeFilter === "ALL"
      ? articleCards
      : articleCards.filter((article) => article.category === activeFilter);

  const handleTabClick = (tab: (typeof contentTabs)[number]) => {
    setActiveTab(tab.value);
    document.getElementById(tab.sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const togglePreference = (key: keyof typeof preferences) => {
    setPreferences((current) => ({
      ...current,
      [key]: !current[key],
    }));
  };

  return (
    <div className="bg-white text-[#173632]">
      <section id="blog-top" className="bg-[#071d19]">
        <div className="relative min-h-[560px] overflow-hidden md:min-h-[640px] lg:min-h-[720px]">
          <img
            src="/hero-bg.jpg"
            alt="A warm worship atmosphere at Giants Cathedral"
            className="absolute inset-0 h-full w-full object-cover object-[72%_center]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(11,34,30,0.98) 0%, rgba(10,33,29,0.96) 34%, rgba(9,31,27,0.88) 50%, rgba(9,31,27,0.58) 66%, rgba(9,31,27,0.18) 82%, rgba(9,31,27,0.04) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 8% 14%, rgba(33, 139, 119, 0.22) 0%, rgba(16, 61, 53, 0.12) 22%, rgba(9, 31, 27, 0) 48%)",
            }}
          />

          <div className="relative mx-auto flex min-h-[560px] max-w-7xl items-center px-5 py-16 sm:px-8 md:min-h-[640px] lg:min-h-[720px] lg:px-10">
            <div className="max-w-[560px]">
              <SectionEyebrow>{heroCopy.eyebrow}</SectionEyebrow>
              <h1 className="mt-4 whitespace-pre-line font-display text-[3rem] font-bold leading-[0.92] tracking-[-0.06em] text-white sm:text-[4.4rem] lg:text-[5.3rem]">
                {heroCopy.title}
              </h1>
              <p className="mt-6 max-w-[520px] text-[0.98rem] leading-[1.9] text-[#606A68] sm:text-[1.02rem]">
                {heroCopy.description}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button className="h-12 rounded-md bg-[#17b39b] px-6 text-sm font-medium text-white hover:bg-[#14957f]">
                  Today's Devotional
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  className="h-12 rounded-md border-white/18 bg-transparent px-6 text-sm font-medium text-white hover:bg-white/10 hover:text-white"
                >
                  Read Articles
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RevealSection className="bg-[#f8f0e0] px-5 py-14 sm:px-8 md:py-16 lg:px-10 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="overflow-hidden rounded-[16px] shadow-[0_18px_45px_rgba(15,37,32,0.09)]">
            <img
              src="/about-worship.jpg"
              alt="Church members worshipping together"
              className="h-full min-h-[320px] w-full object-cover"
            />
          </div>

          <div className="max-w-[620px]">
            <SectionEyebrow tone="gold">
              {featuredDevotional.eyebrow}
            </SectionEyebrow>
            <h2 className="mt-4 font-display text-[2.5rem] font-bold leading-[1] tracking-[-0.05em] text-[#17312c] sm:text-[3.4rem]">
              {featuredDevotional.title}
            </h2>

            <div className="mt-5 border-l-[3px] border-[#dd9806] pl-4">
              <p className="font-display text-[1rem] italic leading-[1.8] text-[#6c6d62]">
                {featuredDevotional.verse}
              </p>
            </div>

            <p className="mt-4 text-[0.78rem] font-bold uppercase tracking-[0.12em] text-[#b88316]">
              {featuredDevotional.reference}
            </p>

            <p className="mt-6 max-w-[580px] text-[0.96rem] leading-[1.85] text-[#6f7f7a]">
              {featuredDevotional.description}
            </p>

            <Button className="mt-8 h-11 rounded-md bg-[#dd9806] px-6 text-sm font-medium text-white hover:bg-[#c38205]">
              Read Full Devotional
            </Button>
          </div>
        </div>
      </RevealSection>

      <section className="bg-[#F4F7F6] border-b px-5 py-4 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3">
          {contentTabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => handleTabClick(tab)}
              className={cn(
                "relative text-[0.74rem] font-bold uppercase tracking-[0.12em] transition-colors",
                activeTab === tab.value
                  ? "text-[#19b39c]"
                  : "text-white/42 hover:text-white/78",
              )}
            >
              {tab.label}
              <span
                className={cn(
                  "absolute -bottom-[10px] left-0 h-[2px] bg-[#19b39c] transition-all",
                  activeTab === tab.value ? "w-full" : "w-0",
                )}
              />
            </button>
          ))}
        </div>
      </section>

      <RevealSection
        id="open-heavens"
        className="scroll-mt-28 bg-[#f3f7f6] px-5 py-16 sm:px-8 md:py-20 lg:px-10 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.96fr_1.04fr] lg:items-start lg:gap-16">
            <div>
              <SectionEyebrow tone="gold">Daily Devotional</SectionEyebrow>
              <h2 className="mt-4 font-display text-[2.8rem] font-bold leading-[0.98] tracking-[-0.05em] text-[#17312c] sm:text-[3.5rem]">
                Open <span className="text-[#dd9806]">Heavens</span>
              </h2>

              <article className="mt-10 overflow-hidden bg-[#08231e] text-white shadow-[0_18px_45px_rgba(10,34,29,0.12)]">
                <div className="px-6 py-7 sm:px-7">
                  <p className="text-[0.74rem] font-bold uppercase tracking-[0.12em] text-[#d9a13a]">
                    Today · April 2, 2026
                  </p>
                  <h3 className="mt-5 font-display text-[2.15rem] font-bold leading-[1.02] tracking-[-0.04em]">
                    {featuredDevotional.title}
                  </h3>
                  <div className="mt-5 border-l-[3px] border-[#dd9806] pl-4">
                    <p className="font-display text-[1rem] italic leading-[1.8] text-white/78">
                      {featuredDevotional.verse}
                    </p>
                  </div>
                  <p className="mt-4 text-[0.78rem] font-bold uppercase tracking-[0.12em] text-[#d9a13a]">
                    {featuredDevotional.reference}
                  </p>
                  <p className="mt-6 text-[0.96rem] leading-[1.85] text-white/74">
                    {featuredDevotional.description}
                  </p>
                </div>
                <div className="flex flex-col gap-4 bg-[#0d2e27] px-6 py-5 sm:flex-row sm:items-end sm:justify-between sm:px-7">
                  <div>
                    <p className="text-[1rem] font-medium">
                      Pastor E.A Adeboye
                    </p>
                    <p className="mt-1 text-[0.76rem] uppercase tracking-[0.1em] text-white/55">
                      General Overseer · RCCG Worldwide
                    </p>
                  </div>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-[0.82rem] font-bold uppercase tracking-[0.08em] text-[#dd9806]"
                  >
                    Read Full Entry
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </article>

              <p className="mt-8 max-w-[470px] text-[0.96rem] leading-[1.85] text-[#73847f]">
                The Open Heavens daily devotional by Pastor E.A. Adeboye is one
                of the most widely read daily devotionals in the world. Start
                every morning with the Word.
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-[1.15rem] font-medium text-[#203733]">
                  Recent <span className="text-[#dd9806]">Entries</span>
                </h3>
                <Button
                  variant="outline"
                  className="h-10 rounded-md border-[#7ad0c0] bg-transparent px-4 text-sm font-medium text-[#18af96] hover:bg-[#dff4ef]"
                >
                  View Archive
                </Button>
              </div>

              <div className="mt-6 space-y-4">
                {recentEntries.map((entry) => (
                  <EntryListItem
                    key={`${entry.day}-${entry.title}`}
                    entry={entry}
                  />
                ))}
              </div>

              <div className="mt-8 bg-[#08231e] px-5 py-6 text-white shadow-[0_16px_40px_rgba(10,34,29,0.12)] sm:px-6">
                <h4 className="font-display text-[1.7rem] font-bold leading-[1.1]">
                  Get <span className="text-[#dd9806]">Open Heavens</span> In
                  Your Inbox
                </h4>
                <p className="mt-3 max-w-[520px] text-[0.94rem] leading-[1.8] text-white/56">
                  Receive each day's devotional every morning before you start
                  your day. Free, always.
                </p>

                <form
                  className="mt-5 flex flex-col gap-3 sm:flex-row"
                  onSubmit={(event) => event.preventDefault()}
                >
                  <Input
                    type="email"
                    placeholder="Your email address"
                    className="h-11 rounded-md border-[#d9d3c1] bg-[#f3e8d4] text-[#17312c] placeholder:text-[#7c8278]"
                  />
                  <Button className="h-11 rounded-md bg-[#dd9806] px-5 text-sm font-medium text-white hover:bg-[#c38205]">
                    Subscribe
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      <RevealSection
        id="pastors-message"
        className="scroll-mt-28 border-t border-[#d5ece6] bg-[#edf8f6] px-5 py-16 sm:px-8 md:py-20 lg:px-10 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionEyebrow>Weekly Word</SectionEyebrow>
              <h2 className="mt-4 font-display text-[2.8rem] font-bold leading-[0.98] tracking-[-0.05em] text-[#17312c] sm:text-[3.45rem]">
                Pastor's Message
              </h2>
            </div>

            <Button
              variant="outline"
              className="h-10 rounded-md border-[#79d2c1] bg-transparent px-4 text-sm font-medium text-[#18af96] hover:bg-white/60"
            >
              All Messages
            </Button>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:gap-14">
            <div className="relative overflow-hidden rounded-[14px] shadow-[0_16px_40px_rgba(13,42,37,0.08)]">
              <img
                src="/about-worship.jpg"
                alt="Church members during worship"
                className="h-full min-h-[320px] w-full object-cover"
              />
              <span className="absolute left-5 top-5 rounded-[4px] bg-[#19b39c] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white">
                Latest Message
              </span>
            </div>

            <div>
              <SectionEyebrow>{pastorFeature.eyebrow}</SectionEyebrow>
              <h3 className="mt-4 font-display text-[2.35rem] font-bold leading-[1.04] tracking-[-0.05em] text-[#17312c] sm:text-[3.35rem]">
                {pastorFeature.title}
              </h3>
              <p className="mt-4 text-[0.78rem] font-bold uppercase tracking-[0.12em] text-[#2b9b88]">
                {pastorFeature.meta}
              </p>
              <p className="mt-6 max-w-[600px] text-[0.96rem] leading-[1.85] text-[#6f847e]">
                {pastorFeature.description}
              </p>

              <Button className="mt-8 h-11 rounded-md bg-[#18af96] px-5 text-sm font-medium text-white hover:bg-[#14957f]">
                Read Full Message
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {pastorCards.map((article, index) => (
              <ArticleCard
                key={`${article.title}-${index}`}
                article={{
                  ...article,
                  image: articleCards[index]?.image ?? "/about-worship.jpg",
                }}
              />
            ))}
          </div>
        </div>
      </RevealSection>

      <RevealSection
        id="all-articles"
        className="scroll-mt-28 bg-white px-5 py-16 sm:px-8 md:py-20 lg:px-10 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <SectionEyebrow>Explore</SectionEyebrow>
              <h2 className="mt-4 font-display text-[2.8rem] font-bold leading-[0.98] tracking-[-0.05em] text-[#17312c] sm:text-[3.45rem]">
                All <span className="text-[#18af96]">Articles</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {articleFilters.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveFilter(filter.value)}
                  className={cn(
                    "rounded-[4px] border px-3 py-2 text-[0.74rem] font-bold uppercase tracking-[0.1em] transition-colors",
                    activeFilter === filter.value
                      ? "border-[#18af96] bg-[#18af96] text-white"
                      : "border-[#d6ebe5] bg-transparent text-[#5f8f86] hover:border-[#8ad7ca] hover:text-[#18af96]",
                  )}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredArticles.map((article) => (
              <ArticleCard
                key={`${article.title}-${article.date}`}
                article={article}
              />
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Button className="h-11 rounded-md bg-[#18af96] px-6 text-sm font-medium text-white hover:bg-[#14957f]">
              Load More Articles
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </RevealSection>

      <section className="bg-[#fde4a0] px-5 py-16 text-center sm:px-8 md:py-20 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <p className="font-display text-[2rem] italic leading-[1.35] tracking-[-0.03em] text-[#8d5f1d] sm:text-[3rem]">
            "Each of you should give what you have decided in your heart to
            give, not reluctantly or under compulsion, for God loves a cheerful
            giver."
          </p>
          <p className="mt-7 text-[0.9rem] font-bold uppercase tracking-[0.12em] text-[#8d5f1d]">
            2 Corinthians 9:7
          </p>
        </div>
      </section>

      <section className="bg-[#071d19] px-5 py-16 sm:px-8 md:py-20 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16">
          <div>
            <SectionEyebrow>Stay Connected</SectionEyebrow>
            <h2 className="mt-4 font-display text-[2.7rem] font-bold leading-[0.96] tracking-[-0.05em] text-white sm:text-[3.45rem]">
              Never Miss a Word
            </h2>
            <p className="mt-6 max-w-[520px] text-[0.96rem] leading-[1.85] text-white/44">
              Subscribe to receive the Open Heavens daily devotional, Pastor's
              weekly messages, and new articles delivered straight to your inbox
              every week.
            </p>

            <ul className="mt-7 space-y-4">
              {[
                "Open Heavens devotional - daily, free",
                "Pastor's weekly message - every Sunday",
                "New articles - as published",
                "Upcoming events & announcements",
                "No spam - unsubscribe anytime",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-white/44">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#19b39c]" />
                  <span className="text-[0.96rem] leading-[1.8]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <form
            className="grid gap-5"
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-white/44">
                  Full Name
                </label>
                <Input
                  placeholder="John Doe"
                  className="mt-2 h-12 rounded-md border-white/10 bg-white/5 text-white placeholder:text-white/26"
                />
              </div>
              <div>
                <label className="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-white/44">
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="Enter email address"
                  className="mt-2 h-12 rounded-md border-white/10 bg-white/5 text-white placeholder:text-white/26"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex items-center gap-3 text-white/72">
                <Checkbox
                  checked={preferences.openHeavens}
                  onCheckedChange={() => togglePreference("openHeavens")}
                  className="border-white/20 data-[state=checked]:border-[#19b39c] data-[state=checked]:bg-[#19b39c]"
                />
                <span className="text-[0.96rem] leading-[1.7]">
                  Open Heavens - daily devotional
                </span>
              </label>

              <label className="flex items-center gap-3 text-white/72">
                <Checkbox
                  checked={preferences.messages}
                  onCheckedChange={() => togglePreference("messages")}
                  className="border-white/20 data-[state=checked]:border-[#19b39c] data-[state=checked]:bg-[#19b39c]"
                />
                <span className="text-[0.96rem] leading-[1.7]">
                  Pastor's Messages - weekly
                </span>
              </label>

              <label className="flex items-center gap-3 text-white/72 sm:col-span-2">
                <Checkbox
                  checked={preferences.articles}
                  onCheckedChange={() => togglePreference("articles")}
                  className="border-white/20 data-[state=checked]:border-[#19b39c] data-[state=checked]:bg-[#19b39c]"
                />
                <span className="text-[0.96rem] leading-[1.7]">
                  New Articles & Events - as published
                </span>
              </label>
            </div>

            <label className="grid grid-cols-[auto_1fr] items-start gap-3 text-white/44">
              <Checkbox
                checked={newsletterConsent}
                onCheckedChange={(checked) =>
                  setNewsletterConsent(checked === true)
                }
                className="mt-1 border-white/20 data-[state=checked]:border-[#19b39c] data-[state=checked]:bg-[#19b39c]"
              />
              <span className="text-[0.92rem] leading-[1.8]">
                I agree to the{" "}
                <a
                  href="#"
                  className="text-[#19b39c] underline underline-offset-4"
                >
                  privacy policy
                </a>
                . My information will only be used to prepare for my visit and
                will not be shared with third parties. (PIPEDA compliant)
              </span>
            </label>

            <Button className="h-12 rounded-md bg-[#19b39c] text-sm font-medium text-white hover:bg-[#14957f] sm:h-14">
              Subscribe Now
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}

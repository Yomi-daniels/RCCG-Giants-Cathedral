import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Play, ArrowRight, Clock, User, Youtube, X } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type YouTubeSermon = {
  youtubeId: string;
  title: string;
  pastor?: string;
  date?: string;
  duration?: string;
  description?: string;
};

const YOUTUBE_SEARCH_QUERY = "giants cathedral london";
const YOUTUBE_SEARCH_URL =
  "https://www.youtube.com/results?search_query=giants+cathedral+london";

function getYouTubeEmbedSrc(params: {
  videoId?: string;
  searchQuery?: string;
}) {
  if (params.videoId) {
    return `https://www.youtube-nocookie.com/embed/${params.videoId}?autoplay=1&rel=0&modestbranding=1`;
  }

  const list = encodeURIComponent(params.searchQuery ?? YOUTUBE_SEARCH_QUERY);
  return `https://www.youtube-nocookie.com/embed?listType=search&list=${list}&autoplay=1&rel=0&modestbranding=1`;
}

function getYouTubeThumbnail(videoId: string) {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

function getYouTubeWatchUrl(videoId: string) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

const sermons: YouTubeSermon[] = [
  {
    youtubeId: "cGS_8xxLpNU",
    title: "Shout of Triumph || Thanksgiving Sunday || 1st March 2026",
    date: "March 1, 2026",
    description: "Thanksgiving Sunday service message and worship experience.",
  },
  {
    youtubeId: "NTcP-Fugs6o",
    title: "Shout of Triumph || Choir's Weekend || 8th of March 2026",
    date: "March 8, 2026",
    description: "Choir's Weekend service message and worship.",
  },
  {
    youtubeId: "3g-_T_hgRnc",
    title:
      "WHEN THE LORD SPEAKS || MULTICULTURAL THANKSGIVING SERVICE || 4th Of January 2026",
    date: "January 4, 2026",
    description: "Multicultural Thanksgiving service message.",
  },
  {
    youtubeId: "UYRr1UrfQp4",
    title: "JESUS THE REAL FEAST || CAROL SERVICE || 21ST OF DECEMBER 2025",
    date: "December 21, 2025",
    description: "Carol service celebration and message.",
  },
  {
    youtubeId: "o_H4Ja8RXk8",
    title: "ENCOUNTER NIGHT",
    description: "Encounter Night service.",
  },
  { youtubeId: "8uPt1SDy0g8", title: "Sermon Video" },
  { youtubeId: "-ehVq5SGikY", title: "Sermon Video" },
  { youtubeId: "K4m4LyJ9iU0", title: "Sermon Video" },
  { youtubeId: "Ne7ZzX-jtrI", title: "Sermon Video" },
];

export default function Sermons() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();
  const [selectedSermon, setSelectedSermon] = useState<YouTubeSermon | null>(
    null,
  );
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isModalPlaying, setIsModalPlaying] = useState(false);
  const [visibleCount, setVisibleCount] = useState(6);

  const featuredSermon = sermons[0];
  const visibleSermons = sermons.slice(0, visibleCount);

  const handleWatchSermon = (sermon: YouTubeSermon) => {
    setSelectedSermon(sermon);
    setIsModalPlaying(false);
    setIsVideoOpen(true);
  };

  return (
    <section
      id="sermons"
      ref={ref}
      className="bg-[#C8E8E2] py-12 md:py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <p
          className={`text-[#0FA88A] text-[14px] font-semibold tracking-[2%] leading-[24px] uppercase mb-1  transition-all duration-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Media & Messages
        </p>
        <h2
          className={`font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-church-dark font-bold mb-8 md:mb-12 lg:mb-14 transition-all duration-500 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Recent Sermons
        </h2>

        {/* Featured Sermon */}
        <div
          className={`bg-white rounded-[20px] p-4 md:p-6 lg:p-8 mb-8 md:mb-10 shadow-sm transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "200ms" }}
        >
          <div className="grid lg:grid-cols-2 gap-4 md:gap-6 lg:gap-8 items-center">
            {/* Video Thumbnail */}
            <div
              className="relative border-[4px] border-[#0FA88A] overflow-hidden group cursor-pointer img-zoom"
              onClick={() => handleWatchSermon(featuredSermon)}
            >
              <img
                src={getYouTubeThumbnail(featuredSermon.youtubeId)}
                alt={featuredSermon.title}
                className="w-full h-[200px] sm:h-[250px] md:h-[300px] object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-church-green/85 flex items-center justify-center shadow-lg">
                  <Play className="w-5 h-5 md:w-6 md:h-6 text-white ml-0.5" />
                </div>
              </div>
            </div>

            {/* Content */}
            <div>
              <span className="inline-block px-2 md:px-3 py-1 bg-church-gold/20 text-church-gold text-[10px] md:text-xs font-semibold rounded mb-3 md:mb-4">
                FEATURED SERMON
              </span>
              <h3 className="font-display text-xl md:text-2xl lg:text-3xl font-bold text-church-dark mb-2 md:mb-3">
                {featuredSermon.title}
              </h3>
              <div className="flex flex-wrap items-center gap-2 md:gap-4 text-[#0FA88A] text-xs md:text-sm font-medium mb-3 md:mb-4">
                {featuredSermon.pastor && (
                  <>
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3 md:w-4 md:h-4" />
                      {featuredSermon.pastor}
                    </span>
                    <span>•</span>
                  </>
                )}
                {featuredSermon.date && (
                  <>
                    <span>{featuredSermon.date}</span>
                    {featuredSermon.duration && <span>•</span>}
                  </>
                )}
                {featuredSermon.duration && (
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 md:w-4 md:h-4" />
                    {featuredSermon.duration}
                  </span>
                )}
              </div>
              <p className="text-gray-600 text-sm md:text-base mb-4 md:mb-6">
                {featuredSermon.description ??
                  "Watch the latest message from Giants Cathedral."}
              </p>
              <div className="flex flex-wrap gap-2 md:gap-3">
                <Button
                  className="bg-[#0FA88A] hover:bg-church-green-dark text-white text-sm"
                  onClick={() => handleWatchSermon(featuredSermon)}
                >
                  <Play className="w-4 h-4 mr-2" />
                  Watch Sermon
                </Button>
                <Button
                  variant="outline"
                  className="border-[#0FA88A] text-[#0FA88A] hover:bg-church-green text-sm"
                  onClick={() =>
                    window.open(
                      getYouTubeWatchUrl(featuredSermon.youtubeId),
                      "_blank",
                      "noopener,noreferrer",
                    )
                  }
                >
                  <Youtube className="w-4 h-4 mr-2" />
                  Watch on YouTube
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Sermons Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-10">
          {visibleSermons.slice(1).map((sermon, index) => (
            <div
              key={index}
              className={`bg-white  overflow-hidden shadow-sm group cursor-pointer transition-all duration-500 hover:shadow-lg ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
              onClick={() => handleWatchSermon(sermon)}
            >
              {/* Thumbnail */}
              <div className="relative h-40 sm:h-44 md:h-48 overflow-hidden">
                <img
                  src={getYouTubeThumbnail(sermon.youtubeId)}
                  alt={sermon.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-church-green/85 flex items-center justify-center shadow-md">
                    <Play className="w-4 h-4 md:w-5 md:h-5 text-white ml-0.5" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 md:p-5">
                <h4 className="font-display text-base md:text-lg font-bold text-church-dark mb-2 line-clamp-2 group-hover:text-[#0FA88A] transition-colors">
                  {sermon.title}
                </h4>
                <div className="flex flex-wrap items-center gap-1 md:gap-2 text-[#0FA88A] text-[10px] md:text-xs">
                  {sermon.pastor && (
                    <>
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {sermon.pastor}
                      </span>
                      <span>•</span>
                    </>
                  )}
                  {sermon.date && <span>{sermon.date}</span>}
                  {sermon.duration && (
                    <>
                      {sermon.date && <span>•</span>}
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {sermon.duration}
                      </span>
                    </>
                  )}
                  {!sermon.pastor && !sermon.date && !sermon.duration && (
                    <span>Watch on YouTube</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-between gap-4 transition-all duration-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: "600ms" }}
        >
          <p className="text-gray-600 text-sm text-center sm:text-left">
            Miss a service? All messages are available on our YouTube channel
            and website archive.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 items-center">
            {visibleCount < sermons.length ? (
              <Button
                className="bg-[#0FA88A] hover:bg-church-green-dark text-white transition-all hover:scale-105"
                onClick={() =>
                  setVisibleCount((c) => Math.min(c + 6, sermons.length))
                }
              >
                See All Sermons
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                className="bg-[#0FA88A] hover:bg-church-green-dark text-white transition-all hover:scale-105"
                onClick={() => setVisibleCount(6)}
              >
                Show Less
              </Button>
            )}
            <Button
              variant="outline"
              className="border-[#0FA88A] text-[#0FA88A] hover:bg-church-green text-sm"
              onClick={() =>
                window.open(
                  YOUTUBE_SEARCH_URL,
                  "_blank",
                  "noopener,noreferrer"
                )
              }
            >
              More on YouTube
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      <Dialog
        open={isVideoOpen}
        onOpenChange={(open) => {
          setIsVideoOpen(open);
          if (!open) setIsModalPlaying(false);
        }}
      >
        <DialogContent
          showCloseButton={false}
          className="max-w-4xl w-[95vw] p-0 overflow-hidden bg-black"
        >
          <DialogHeader className="relative p-4 bg-church-dark">
            <DialogTitle className="text-white text-left pr-8">
              {selectedSermon?.title}
            </DialogTitle>
            <DialogClose asChild>
              <button
                type="button"
                className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-white/80 transition-colors hover:bg-white/15 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/40"
                aria-label="Close video"
              >
                <X className="h-5 w-5" />
              </button>
            </DialogClose>
          </DialogHeader>
          <div className="aspect-video bg-black">
            {!selectedSermon ? null : isModalPlaying ? (
              <iframe
                title={selectedSermon.title}
                src={getYouTubeEmbedSrc({ videoId: selectedSermon.youtubeId })}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                className="relative w-full h-full overflow-hidden"
                onClick={() => setIsModalPlaying(true)}
                aria-label="Play video"
              >
                <img
                  src={getYouTubeThumbnail(selectedSermon.youtubeId)}
                  alt={selectedSermon.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-16 w-16 rounded-full bg-church-green/85 flex items-center justify-center shadow-lg">
                    <Play className="w-7 h-7 text-white ml-0.5" />
                  </div>
                </div>
              </button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}

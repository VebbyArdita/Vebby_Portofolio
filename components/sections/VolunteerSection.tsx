"use client";

import { useRef, useState } from "react";
import { Camera, ChevronLeft, ChevronRight } from "lucide-react";
import { volunteering as volunteerStories } from "@/lib/data";

export default function VolunteerSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [missing, setMissing] = useState<string[]>([]);

  const cards = () =>
    Array.from(trackRef.current?.children ?? []) as HTMLElement[];

  const goTo = (index: number) => {
    const target = cards()[index];
    const track = trackRef.current;
    if (!target || !track) return;
    track.scrollTo({
      left: target.offsetLeft - (track.clientWidth - target.offsetWidth) / 2,
      behavior: "smooth",
    });
  };

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    const gaps = cards().map((c) =>
      Math.abs(c.offsetLeft + c.offsetWidth / 2 - center),
    );
    setActive(gaps.indexOf(Math.min(...gaps)));
  };

  const markMissing = (src: string) =>
    setMissing((list) => (list.includes(src) ? list : [...list, src]));

  return (
    <section id="volunteering" className="overflow-hidden bg-[#160308] py-16 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-rose-200">
          Beyond Work
        </span>
        <h2 className="mt-1 text-3xl font-extrabold tracking-tight">
          Volunteering & Community Service
        </h2>
        <p className="mt-2 text-sm text-white/70">Swipe to see the moments.</p>
      </div>

      <div
        ref={trackRef}
        onScroll={onScroll}
        className="relative mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[10%] py-4 [scrollbar-width:none] sm:px-[22%]"
      >
        {volunteerStories.map((story, i) => (
          <figure
            key={story.photo}
            className={`w-full max-w-2xl shrink-0 snap-center overflow-hidden rounded-[2rem] border border-white/15 transition duration-500 ${active === i ? "scale-100 opacity-100" : "scale-90 opacity-50"}`}
          >
            {!missing.includes(story.photo) ? (
              <img
                src={story.photo}
                alt={story.title}
                ref={(img) => {
                  if (img?.complete && img.naturalWidth === 0) markMissing(story.photo);
                }}
                onError={() => markMissing(story.photo)}
                className="aspect-[3/2] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[3/2] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#8C2540] to-[#2A0811] px-4 text-center">
                <Camera className="h-8 w-8" />
                <span className="break-all font-mono text-xs">public{story.photo}</span>
              </div>
            )}
            <figcaption className="bg-black/50 p-5">
              <span className="font-mono text-xs text-rose-200">
                0{i + 1} / 0{volunteerStories.length}
              </span>
              <p className="text-base font-extrabold sm:text-xl">{story.title}</p>
              <p className="text-sm text-white/80">{story.description}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="no-print mt-4 flex items-center justify-center gap-4">
        <button
          onClick={() => goTo(Math.max(0, active - 1))}
          aria-label="Previous photo"
          className="cursor-pointer rounded-full border border-white/30 p-2 hover:bg-white/10"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        {volunteerStories.map((story, i) => (
          <button
            key={story.photo}
            onClick={() => goTo(i)}
            aria-label={`Photo ${i + 1}`}
            className={`h-2 cursor-pointer rounded-full transition-all ${active === i ? "w-8 bg-white" : "w-2 bg-white/40"}`}
          />
        ))}
        <button
          onClick={() => goTo(Math.min(volunteerStories.length - 1, active + 1))}
          aria-label="Next photo"
          className="cursor-pointer rounded-full border border-white/30 p-2 hover:bg-white/10"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}

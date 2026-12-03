"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DocumentItem } from "@/lib/data";

// Penampil dokumen yang bisa digeser, dengan tab di atasnya
export default function DocumentViewer({ documents }: { documents: DocumentItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const goTo = (index: number) => {
    const track = trackRef.current;
    const next = Math.min(documents.length - 1, Math.max(0, index));
    track?.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-2">
        {documents.map((doc, i) => (
          <button
            key={doc.title}
            onClick={() => goTo(i)}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition ${active === i ? "bg-[#7A1F35] text-white" : "bg-neutral-100 text-neutral-600"}`}
          >
            {doc.title}
          </button>
        ))}
      </div>

      <div
        ref={trackRef}
        onScroll={(e) => {
          const el = e.currentTarget;
          if (el.clientWidth) setActive(Math.round(el.scrollLeft / el.clientWidth));
        }}
        className="flex snap-x snap-mandatory overflow-x-auto rounded-2xl bg-neutral-100 [scrollbar-width:none]"
      >
        {documents.map((doc) => (
          <figure key={doc.title} className="w-full shrink-0 snap-center p-3">
            {doc.image ? (
              <img src={doc.image} alt={doc.title} className="h-[50vh] w-full object-contain" />
            ) : (
              <div className="flex h-[50vh] items-center justify-center px-6 text-center text-2xl font-extrabold text-[#7A1F35]">
                {doc.title}
              </div>
            )}
            <figcaption className="mt-2 text-center text-xs text-neutral-600">{doc.note}</figcaption>
          </figure>
        ))}
      </div>

      {documents.length > 1 && (
        <div className="mt-3 flex items-center justify-center gap-4">
          <button onClick={() => goTo(active - 1)} aria-label="Previous document" className="cursor-pointer rounded-full bg-neutral-100 p-2">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="font-mono text-xs">{active + 1} / {documents.length}</span>
          <button onClick={() => goTo(active + 1)} aria-label="Next document" className="cursor-pointer rounded-full bg-neutral-100 p-2">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}

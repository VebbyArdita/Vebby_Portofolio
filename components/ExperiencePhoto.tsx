"use client";

import { useEffect, useRef, useState } from "react";
import { Camera } from "lucide-react";
import DocumentViewer from "@/components/DocumentViewer";
import Modal from "@/components/Modal";
import { DocumentItem } from "@/lib/data";

// Foto dokumentasi bergaya polaroid dengan selotip
export default function ExperiencePhoto({
  src,
  caption,
  flip,
  documents,
}: {
  src: string;
  caption: string;
  flip: boolean;
  documents?: DocumentItem[];
}) {
  const ref = useRef<HTMLImageElement>(null);
  const [missing, setMissing] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setMissing(true);
  }, []);

  return (
    <figure
      className={`relative mx-auto w-full max-w-[17rem] self-center rounded-md border border-neutral-200 bg-white p-2.5 pb-3 shadow-lg transition duration-300 hover:rotate-0 hover:scale-105 hover:shadow-2xl ${flip ? "-rotate-3" : "rotate-3"}`}
    >
      <span
        aria-hidden="true"
        className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-2 bg-[#7A1F35]/25"
      />
      {!missing ? (
        <img
          ref={ref}
          src={src}
          alt={caption}
          onError={() => setMissing(true)}
          className={`aspect-[4/3] w-full ${documents ? "object-contain" : "object-cover"}`}
        />
      ) : (
        <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#7A1F35] to-[#160308] px-3 text-center text-white">
          <Camera className="h-6 w-6" />
          <span className="break-all font-mono text-[10px]">public{src}</span>
        </div>
      )}
      <figcaption className="mt-2.5 text-center font-mono text-[11px] font-semibold text-neutral-700">
        {caption}
      </figcaption>
      <button
        onClick={() => setOpen(true)}
        className="no-print mx-auto mt-2 block cursor-pointer rounded-full bg-[#7A1F35] px-3 py-1 text-[11px] font-bold text-white"
      >
        {documents?.[0]?.title === "Certificate" ? "View Certificate" : "View Photo"}
      </button>
      {open && (
        <Modal title={caption} onClose={() => setOpen(false)}>
          <DocumentViewer
            documents={documents ?? [{ title: "Photo", note: caption, image: src }]}
          />
        </Modal>
      )}
    </figure>
  );
}

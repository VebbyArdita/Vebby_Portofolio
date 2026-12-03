"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, Award, GraduationCap, MapPin } from "lucide-react";
import { profileData } from "@/lib/data";

const BIG_NAME = "VEBBY";
const floatingBadges = [
  { label: "C#", pos: "left-0 top-[12%]" },
  { label: "Unity", pos: "right-0 top-[22%]" },
  { label: "Excel", pos: "left-2 top-[52%]" },
  { label: "JS", pos: "right-3 top-[62%]" },
];

export default function HeroSection() {
  const imgRef = useRef<HTMLImageElement>(null);
  const [imgError, setImgError] = useState(false);

  // Cek ulang kalau gambar sudah gagal dimuat sebelum React aktif
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setImgError(true);
  }, []);

  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-gradient-to-br from-[#7A1F35] via-[#541124] to-[#160308] pt-24 text-white"
    >
      {/* Nama besar bergaris di belakang */}
      <div
        aria-hidden="true"
        className="hero-outline pointer-events-none absolute inset-x-0 top-20 -z-10 select-none text-center text-[27vw] font-extrabold leading-none tracking-tighter"
      >
        {BIG_NAME}
      </div>

      <div className="mx-auto grid max-w-6xl items-end gap-8 px-4 sm:px-6 lg:min-h-[calc(100vh-6rem)] lg:grid-cols-12">
        <div className="hero-rise self-center py-8 lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/25 px-3.5 py-1.5 text-xs">
            <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
            {profileData.availability}
          </p>
          <h1 className="hero-name mt-6 text-5xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-7xl">
            Vebby
            <br />
            Ardita
            <br />
            Manalu
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
            {profileData.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5">
              <Award className="h-4 w-4" /> BNSP Junior Web Developer
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5">
              <GraduationCap className="h-4 w-4" /> GPA{" "}
              {profileData.education.gpa} -{" "}
              {profileData.education.university}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5">
              <MapPin className="h-4 w-4" /> {profileData.location}
            </span>
          </div>

          <div className="no-print mt-6 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-[#541124] transition hover:-translate-y-0.5"
            >
              Explore My Work <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/30 px-5 py-3 text-sm font-bold transition hover:bg-white/10"
            >
              Let&apos;s Talk
            </a>
          </div>

          {/* Terminal dengan efek mengetik */}
          <div className="mt-6 max-w-xs rounded-xl bg-black/70 p-3 font-mono text-xs">
            <p className="hero-type">$ build EcoSort --webgl</p>
            <p className="hero-done text-rose-200">✓ build complete</p>
          </div>
        </div>

        {/* Foto */}
        <div className="hero-portrait relative flex justify-center self-end lg:col-span-5">
          {!imgError ? (
            <div className="hero-frame w-full max-w-sm overflow-hidden rounded-t-full">
              <img
                ref={imgRef}
                src={profileData.profilePhoto}
                alt={profileData.name}
                onError={() => setImgError(true)}
                className="hero-photo h-[60vh] w-full object-cover object-top lg:h-[75vh]"
              />
            </div>
          ) : (
            <div className="hero-photo flex h-[60vh] w-full max-w-sm items-center justify-center rounded-t-full border border-white/20 bg-white/10 px-6 text-center font-mono text-xs lg:h-[75vh]">
              Add photo at public/projects/vebby-profile.jpg
            </div>
          )}
          {floatingBadges.map((badge, i) => (
            <span
              key={badge.label}
              className={`hero-float absolute ${badge.pos} rounded-xl bg-white px-3 py-1.5 font-mono text-xs font-bold text-[#541124] shadow-xl`}
              style={{ animationDelay: `${i * 0.6}s` }}
            >
              {badge.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

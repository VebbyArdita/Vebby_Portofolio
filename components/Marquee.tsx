import { skillGroups } from "@/lib/data";

// Pita keahlian yang berjalan terus
export default function Marquee() {
  const names = skillGroups.flatMap((group) => group.items.map((s) => s.name));

  return (
    <div aria-hidden="true" className="no-print marquee overflow-hidden bg-black py-4 text-white">
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {names.map((name) => (
              <span key={name} className="flex items-center gap-8 pr-8 text-lg font-extrabold uppercase tracking-wide">
                {name}
                <span className="text-[#C4425F]">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

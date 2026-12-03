import { profileData } from "@/lib/data";

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="border-t border-white/10 bg-[#0B0B0B] py-6 text-center text-xs text-rose-200/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>
          © {year} {profileData.name}. All rights reserved.
        </p>
        <p className="font-mono text-[11px]">
          Built with Next.js & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}

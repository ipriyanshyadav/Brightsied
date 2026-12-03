import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { LiveTile } from "@/components/ui/LiveTile";
import { getIndustries, getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Industries",
  description: "Brightseid software for manufacturing, transport and logistics, and education: the parts of our products that fit your industry.",
  alternates: { canonical: "/industries" },
};

export default async function IndustriesPage() {
  const [site, industries] = await Promise.all([getSettings(), getIndustries()]);
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Software that knows how your industry works."
        intro="Pick your industry to see the problems we solve, how the work flows from start to finish, and which parts of our products fit it."
        tone="dark"
      />
      <section aria-label="All industries" className="bg-ground px-4 py-24 sm:px-8 sm:py-32">
        <ul className="mx-auto grid max-w-[1180px] gap-4 lg:grid-cols-3">
          {industries.map((ind) => (
            <li key={ind.slug}>
              <Link href={`/industries/${ind.slug}`} className="panel-3d group relative isolate flex h-full flex-col overflow-hidden rounded-[32px] p-8 text-white sm:p-10">
                <div aria-hidden="true" className="aurora right-[-10%] top-[-20%] -z-10 h-[60%] w-[60%] bg-[#3b5bff] opacity-25 transition-opacity duration-500 group-hover:opacity-40" />
                <LiveTile kind={ind.tile} sizes="200px" className="w-24 sm:w-28" />
                <h2 className="mt-10 text-[clamp(1.75rem,3vw,2.25rem)] font-medium leading-tight tracking-tight">{ind.name}</h2>
                <p className="mt-3 text-white/60">{ind.summary}</p>
                <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={`${ind.name} solutions`}>
                  {ind.solutions.map((s) => (
                    <li key={s.id} className="panel-cell rounded-md px-2 py-1 text-[11px] text-white/65">
                      {s.name}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto pt-8 text-sm text-[#9fb2ff] transition-colors group-hover:text-white">
                  Explore {ind.name.toLowerCase()} <span aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand site={site} title="Your industry isn't listed?" body="Our products are a starting point. We also build software around the way your business works." />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { StepScroller } from "@/components/sections/StepScroller";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { DemoForm } from "@/components/forms/DemoForm";
import { BlurReveal } from "@/components/ui/BlurReveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { getCaseStudies, getIndustries, getIndustry, getProducts, getServices, getSettings } from "@/lib/content";
import type { TileKind } from "@/components/ui/GlossyTile";

export async function generateStaticParams() {
  const industries = await getIndustries();
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const industry = await getIndustry((await params).slug);
  if (!industry) return {};
  return {
    title: `${industry.name} software`,
    description: industry.summary,
    alternates: { canonical: `/industries/${industry.slug}` },
  };
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const [site, industry, products, services, cases] = await Promise.all([getSettings(), getIndustry(slug), getProducts(), getServices(), getCaseStudies()]);
  if (!industry) notFound();

  // getIndustries has already checked that every product, module and service named here exists.
  const productOf = (s: string) => products.find((p) => p.slug === s)!;
  const demo = productOf(industry.demoProduct);
  const solutions = industry.solutions.map((sol) => {
    const product = productOf(sol.product);
    return { ...sol, productName: product.shortName, moduleNames: sol.modules.map((id) => product.modules.find((m) => m.id === id)!.name) };
  });
  const offered = industry.services.map((s) => services.find((x) => x.slug === s)!);
  const used = new Set(industry.solutions.map((s) => s.product));
  const related = cases.filter((c) => c.caseStudy?.product && used.has(c.caseStudy.product));
  const [left, right] = (["docs", "queue", "audit", "db"] as const satisfies readonly TileKind[]).filter((k) => k !== industry.tile);

  const industryLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${industry.name} software`,
    description: industry.summary,
    url: `${site.url}/industries/${industry.slug}`,
    about: [...used].map((p) => ({ "@type": "SoftwareApplication", name: productOf(p).name, url: `${site.url}/products/${p}` })),
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };

  return (
    <>
      <PageHero eyebrow={`Industries · ${industry.name}`} title={industry.headline} intro={industry.intro} tone="dark" tiles={[left, industry.tile, right]}>
        <a href="#demo" className="btn-light rounded-xl px-5 py-2.5 text-sm font-medium">
          Request a demo
        </a>
        <a href="#how-it-works" className="panel-cell rounded-xl px-5 py-2.5 text-sm font-medium text-white/90 transition-colors hover:text-white">
          See how it works
        </a>
      </PageHero>

      <section aria-labelledby="challenges-title" className="bg-ground px-4 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-[1180px]">
          <p className="eyebrow">{industry.name}</p>
          <BlurReveal id="challenges-title" className="mt-4 max-w-[22ch] text-section font-medium">
            What gets in the way today.
          </BlurReveal>
          <p className="mt-5 text-ink/60">Made for {industry.audience.join(", ").toLowerCase()}.</p>
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {industry.challenges.map((c, i) => (
              <li key={c.title} className="card-soft rounded-[24px] p-7">
                <span className="font-mono text-xs text-muted">0{i + 1}</span>
                <h3 className="mt-4 text-xl font-medium tracking-tight">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="how-it-works" aria-labelledby="journey-title" className="scroll-mt-24 bg-ground px-4 pb-24 sm:px-8 sm:pb-32">
        <div className="mx-auto max-w-[1180px]">
          <p className="eyebrow">How it works</p>
          <BlurReveal id="journey-title" className="mt-4 max-w-[22ch] text-section font-medium">
            One system, from start to finish.
          </BlurReveal>
          <div className="mt-10">
            <StepScroller steps={industry.steps} rules={demo.rules} />
          </div>
        </div>
      </section>

      <section aria-labelledby="solutions-title" className="bg-ground px-4 pb-24 sm:px-8 sm:pb-32">
        <div className="mx-auto max-w-[1180px]">
          <p className="eyebrow">Solutions</p>
          <BlurReveal id="solutions-title" className="mt-4 max-w-[22ch] text-section font-medium">
            Start with the part you need most.
          </BlurReveal>
          <ul className="mt-12 grid gap-4 lg:grid-cols-2">
            {solutions.map((sol) => (
              <li key={sol.id} id={sol.id} className="panel-3d flex scroll-mt-24 flex-col rounded-[28px] p-7 text-white sm:p-9">
                <span className="font-mono text-xs text-white/45">{sol.productName}</span>
                <h3 className="mt-2 text-2xl font-medium tracking-tight">{sol.name}</h3>
                <p className="mt-2 text-white/60">{sol.summary}</p>
                <ul className="mt-6 flex flex-col gap-2.5">
                  {sol.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-sm text-white/85">
                      <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#9fb2ff] shadow-[0_0_6px_1px_rgba(111,139,255,0.8)]" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={`Modules in ${sol.name}`}>
                  {sol.moduleNames.map((name) => (
                    <li key={name} className="panel-cell rounded-md px-2 py-1 text-[11px] text-white/65">
                      {name}
                    </li>
                  ))}
                </ul>
                <Link href={`/products/${sol.product}#${sol.modules[0]}`} className="mt-auto pt-8 text-sm text-[#9fb2ff] transition-colors hover:text-white">
                  See it in {sol.productName} <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {offered.length > 0 && (
        <section aria-labelledby="custom-title" className="bg-ground px-4 pb-24 sm:px-8 sm:pb-32">
          <div className="card-soft mx-auto grid max-w-[1180px] gap-8 rounded-[28px] p-7 sm:p-10 lg:grid-cols-[5fr_7fr] lg:items-center">
            <div>
              <h2 id="custom-title" className="text-section font-medium">Not on the list?</h2>
              <p className="mt-4 max-w-[48ch] text-ink/60">
                Every business runs a little differently. If you need a report, a link to software you already use, or something new, we build it.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {offered.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="glass group flex h-full flex-col rounded-2xl p-5 transition-colors">
                    <span className="font-medium tracking-tight">{s.name}</span>
                    <span className="mt-1 text-sm text-ink/60">{s.summary}</span>
                    <span className="mt-auto pt-4 text-sm text-brand transition-colors group-hover:text-ink">
                      Learn more <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="work-title" className="bg-ground px-4 pb-24 sm:px-8 sm:pb-32">
          <div className="mx-auto max-w-[1180px]">
            <h2 id="work-title" className="eyebrow">Related work</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {related.map((w) => (
                <li key={w.slug}>
                  <Link href={`/work/${w.slug}`} className="card-soft group flex h-full flex-col rounded-[24px] p-7">
                    <span className="font-mono text-xs text-muted">{w.where}</span>
                    <span className="mt-3 text-xl font-medium tracking-tight">{w.title}</span>
                    <span className="mt-2 text-sm leading-relaxed text-ink/60">{w.body}</span>
                    <span className="mt-auto pt-5 text-sm text-brand transition-colors group-hover:text-ink">
                      Read the case study <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Faq faqs={industry.faqs} />

      <section id="demo" aria-labelledby="demo-title" className="scroll-mt-24 bg-ground px-4 pb-24 sm:px-8 sm:pb-32">
        <div className="mx-auto grid max-w-[1180px] gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div>
            <p className="eyebrow">Request a demo</p>
            <h2 id="demo-title" className="mt-4 text-section font-medium">See it on your own work.</h2>
            <p className="mt-5 max-w-md text-ink/60">
              A 30-minute guided walkthrough of {demo.shortName} with the people who built it. Tell us a little about your
              team and we&apos;ll set up a time. {site.responseTime}
            </p>
          </div>
          <div className="card-soft rounded-[28px] p-6 sm:p-9">
            <DemoForm product={demo.slug} productName={demo.name} />
          </div>
        </div>
      </section>

      <CtaBand site={site} title="Need it built around your business?" body="We can adapt our products, connect them to what you run today, or build something new." />
      <JsonLd data={industryLd} />
    </>
  );
}

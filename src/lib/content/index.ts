import "server-only";
import * as seed from "@/content/seed/site";
import { packages as seedPackages, services as seedServices } from "@/content/seed/services";
import { industries as seedIndustries } from "@/content/seed/industries";
import { products as seedProducts } from "@/content/seed/products";
import { testimonials as seedTestimonials, work as seedWork } from "@/content/seed/work";
import { publicConfig } from "@/lib/config";
import { cmsEnabled, cmsQuery, cmsRequired } from "@/lib/cms/client";
import * as q from "@/lib/cms/queries";
import { SCENE_KEYS } from "@/lib/scenes";
import type { Audience, EngagementPackage, Hero, Industry, Principle, ProcessStep, Product, Service, SiteSettings, Testimonial, WorkItem } from "./types";

// The only way pages and components read content. With a Sanity project configured
// (NEXT_PUBLIC_SANITY_PROJECT_ID) every getter queries the CMS; without one they serve the
// seed modules in content/seed/, which are also what `npm run cms:seed` uploads.

type Home = { hero: Hero; marquee: string[]; process: ProcessStep[]; principles: Principle[]; audiences: Audience[] };

export async function getSettings(): Promise<SiteSettings> {
  const settings = cmsEnabled ? await cmsRequired<SiteSettings>(q.settingsQuery, {}, "site settings document") : seed.settings;
  return { ...settings, url: publicConfig.siteUrl ?? settings.url };
}

/** Navigation mirrors the routes in app/(site), so it lives in code rather than the CMS. */
export async function getNav() {
  return seed.nav;
}

export async function getHome(): Promise<Home> {
  if (cmsEnabled) return cmsRequired<Home>(q.homeQuery, {}, "home page document");
  return { hero: seed.hero, marquee: seed.marquee, process: seed.process, principles: seed.principles, audiences: seed.audiences };
}

export async function getServices(): Promise<Service[]> {
  return cmsEnabled ? cmsQuery<Service[]>(q.servicesQuery) : seedServices;
}

export async function getService(slug: string): Promise<Service | null> {
  if (cmsEnabled) return cmsQuery<Service | null>(q.serviceQuery, { slug });
  return seedServices.find((s) => s.slug === slug) ?? null;
}

export async function getPackages(slugs?: string[]): Promise<EngagementPackage[]> {
  const all = cmsEnabled ? await cmsQuery<EngagementPackage[]>(q.packagesQuery) : seedPackages;
  return slugs ? all.filter((p) => slugs.includes(p.slug)) : all;
}

export async function getProducts(): Promise<Product[]> {
  return cmsEnabled ? cmsQuery<Product[]>(q.productsQuery) : seedProducts;
}

export async function getProduct(slug: string): Promise<Product | null> {
  if (cmsEnabled) return cmsQuery<Product | null>(q.productQuery, { slug });
  return seedProducts.find((p) => p.slug === slug) ?? null;
}

/**
 * Industries point at products, modules, scenes and services by id. A wrong id is an editing
 * mistake that would leave a gap on the page, so it fails the build (or the revalidation,
 * which keeps the last good page) with a message saying what to fix.
 */
function checkIndustries(industries: Industry[], products: Product[], services: Service[]) {
  const scenes = new Set<string>(SCENE_KEYS);
  const problems: string[] = [];
  for (const ind of industries) {
    const where = `Industry "${ind.slug}"`;
    if (!products.some((p) => p.slug === ind.demoProduct)) problems.push(`${where}: unknown demo product "${ind.demoProduct}"`);
    for (const step of ind.steps) {
      if (!scenes.has(step.scene)) problems.push(`${where}: step "${step.title}" has unknown scene "${step.scene}"`);
    }
    for (const sol of ind.solutions) {
      const product = products.find((p) => p.slug === sol.product);
      if (!product) {
        problems.push(`${where}: solution "${sol.id}" names unknown product "${sol.product}"`);
        continue;
      }
      if (sol.modules.length === 0) problems.push(`${where}: solution "${sol.id}" lists no modules`);
      for (const id of sol.modules) {
        if (!product.modules.some((m) => m.id === id)) problems.push(`${where}: solution "${sol.id}" names module "${id}", which ${product.shortName} doesn't have`);
      }
    }
    for (const slug of ind.services) {
      if (!services.some((s) => s.slug === slug)) problems.push(`${where}: unknown service "${slug}"`);
    }
  }
  if (problems.length) throw new Error(`Industry content has broken references:\n- ${problems.join("\n- ")}`);
}

export async function getIndustries(): Promise<Industry[]> {
  const [industries, products, services] = await Promise.all([
    cmsEnabled ? cmsQuery<Industry[]>(q.industriesQuery) : seedIndustries,
    getProducts(),
    getServices(),
  ]);
  checkIndustries(industries, products, services);
  return industries;
}

export async function getIndustry(slug: string): Promise<Industry | null> {
  return (await getIndustries()).find((i) => i.slug === slug) ?? null;
}

export async function getWork(): Promise<WorkItem[]> {
  if (!cmsEnabled) return seedWork;
  // GROQ returns null for an absent case study or product link; the types use undefined.
  type Raw = Omit<WorkItem, "caseStudy"> & { caseStudy: (NonNullable<WorkItem["caseStudy"]> & { product: string | null }) | null };
  const rows = await cmsQuery<Raw[]>(q.workQuery);
  return rows.map(({ caseStudy, ...item }) => ({
    ...item,
    ...(caseStudy ? { caseStudy: { ...caseStudy, product: caseStudy.product ?? undefined } } : {}),
  }));
}

/** Work items with a full write-up, each published at /work/[slug]. */
export async function getCaseStudies() {
  return (await getWork()).filter((w) => w.caseStudy);
}

export async function getCaseStudy(slug: string) {
  return (await getWork()).find((w) => w.slug === slug && w.caseStudy) ?? null;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return cmsEnabled ? cmsQuery<Testimonial[]>(q.testimonialsQuery) : seedTestimonials.filter((t) => t.published);
}

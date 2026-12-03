import type { MetadataRoute } from "next";
import { getCaseStudies, getIndustries, getProducts, getServices, getSettings } from "@/lib/content";

const PAGES = ["", "/services", "/industries", "/products", "/work", "/about", "/contact", "/privacy", "/terms"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [site, services, industries, products, cases] = await Promise.all([getSettings(), getServices(), getIndustries(), getProducts(), getCaseStudies()]);
  const paths = [
    ...PAGES,
    ...services.map((s) => `/services/${s.slug}`),
    ...industries.map((i) => `/industries/${i.slug}`),
    ...products.map((p) => `/products/${p.slug}`),
    ...cases.map((c) => `/work/${c.slug}`),
  ];
  return paths.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path.split("/").length > 2 ? 0.6 : 0.8,
  }));
}

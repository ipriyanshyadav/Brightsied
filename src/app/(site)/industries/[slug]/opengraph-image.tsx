import { notFound } from "next/navigation";
import { getIndustry, getSettings } from "@/lib/content";
import { OG_SIZE, renderOgCard } from "@/lib/og";

export const alt = "Brightseid software for an industry";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function IndustryImage({ params }: { params: Promise<{ slug: string }> }) {
  const [site, industry] = await Promise.all([getSettings(), getIndustry((await params).slug)]);
  if (!industry) notFound();
  return renderOgCard({ wordmark: site.wordmark, eyebrow: "Industries", lines: [industry.headline], footer: industry.name });
}

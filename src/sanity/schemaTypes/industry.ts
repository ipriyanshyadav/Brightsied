import { defineArrayMember, defineField, defineType, type ArrayRule } from "sanity";
import { order, required, slug, strings, text, tile, titleBodies } from "./fields";
import { walkthrough } from "./product";

// An industry page: the products seen from one industry's side. Solutions point at modules of
// a product by their anchor id; the site refuses to build if an id doesn't exist.
export const industry = defineType({
  name: "industry",
  title: "Industry",
  type: "document",
  fields: [
    order(),
    required("name", "Name"),
    slug(),
    tile(),
    required("summary", "One-line summary", "string", { description: "Used on the industries page and in the menu." }),
    required("headline", "Page headline"),
    text("intro", "Intro", 4),
    strings("audience", "Made for"),
    titleBodies("challenges", "What gets in the way"),
    walkthrough("steps", "How it works", "This industry's end-to-end story. Each step plays an existing scene."),
    defineField({
      name: "solutions",
      title: "Solutions",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            required("id", "Anchor id", "string", { description: "Lower case with dashes, e.g. schools. Used in links and the menu." }),
            required("name", "Name"),
            required("summary", "One-line summary", "string"),
            strings("points", "Results", { description: "Four short results in plain words. No figures we can't back up." }),
            required("product", "Product", "reference", { to: [{ type: "product" }] }),
            strings("modules", "Modules", { description: "Anchor ids of the product's modules, e.g. school-erp.", validation: (r: ArrayRule<string[]>) => r.required().min(1) }),
          ],
          preview: { select: { title: "name", subtitle: "summary" } },
        }),
      ],
    }),
    required("demoProduct", "Demo form product", "reference", { to: [{ type: "product" }], description: "The product the demo form on this page offers." }),
    defineField({
      name: "services",
      title: "Services offered",
      description: "Shown under “Not on the list?” for needs the products don't cover.",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "service" }] })],
    }),
    titleBodies("faqs", "FAQs", ["q", "a"]),
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "summary" } },
});

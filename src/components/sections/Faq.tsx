type Props = { faqs: { q: string; a: string }[]; title?: string };

// Questions as native disclosures: keyboard and screen-reader friendly with no script.
export function Faq({ faqs, title = "Questions" }: Props) {
  if (faqs.length === 0) return null;
  return (
    <section aria-labelledby="faq-title" className="bg-ground px-4 pb-24 sm:px-8 sm:pb-32">
      <div className="mx-auto max-w-[820px]">
        <h2 id="faq-title" className="text-section font-medium">{title}</h2>
        <div className="mt-8 flex flex-col gap-3">
          {faqs.map((f) => (
            <details key={f.q} className="card-soft group rounded-2xl px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium tracking-tight [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="text-muted transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Industry, IndustrySolution, NavItem, SiteSettings } from "@/lib/content/types";
import { isExternal } from "@/lib/contact";

function Roll({ label }: { label: string }) {
  return (
    <span className="roll">
      <span>{label}</span>
      <span aria-hidden="true">{label}</span>
    </span>
  );
}

/** What the industries panel needs: each industry and the anchors of its solutions. */
export type NavIndustry = Pick<Industry, "slug" | "name" | "summary"> & { solutions: Pick<IndustrySolution, "id" | "name">[] };

type Props = { site: SiteSettings; items: NavItem[]; industries: NavIndustry[]; bookHref: string };

const INDUSTRIES_HREF = "/industries";
// Lets the pointer cross the gap between the pill and the panel without closing it.
const HOVER_CLOSE_MS = 180;

// Floating pill nav. Past the hero, the links fold away and leave the wordmark and a ⋮ button,
// which opens them again. On small screens the ⋮ button opens a dropdown panel.
// On wide screens "Industries" opens a panel listing every industry and its solutions (on click,
// keyboard or hover); on small screens it stays a plain link in the dropdown.
export function Nav({ site, items, industries, bookHref }: Props) {
  const [scrolled, setScrolled] = useState(false);
  // The menu remembers the page it was opened on, so navigating closes it.
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (v: boolean) => setOpenOn(v ? pathname : null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [industriesOn, setIndustriesOn] = useState<string | null>(null);
  const industriesRef = useRef<HTMLButtonElement>(null);
  const hoverClose = useRef<ReturnType<typeof setTimeout> | null>(null);
  const current = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`) ? ("page" as const) : undefined;
  const bookExternal = isExternal(bookHref);

  useEffect(() => {
    const onScroll = () => {
      const s = window.scrollY > 140;
      setScrolled(s);
      if (!s) setOpenOn(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenOn(null);
        toggleRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!panelRef.current?.contains(e.target as Node)) setOpenOn(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onClick);
    };
  }, [open]);

  const linksShown = !scrolled || open;
  const industriesOpen = industriesOn === pathname && linksShown;
  const setIndustries = (v: boolean) => {
    if (hoverClose.current) clearTimeout(hoverClose.current);
    setIndustriesOn(v ? pathname : null);
  };
  const onPointerEnter = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && hoverClose.current) clearTimeout(hoverClose.current);
  };
  const onPointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !industriesOpen) return;
    hoverClose.current = setTimeout(() => setIndustriesOn(null), HOVER_CLOSE_MS);
  };

  useEffect(() => {
    if (!industriesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIndustriesOn(null);
        industriesRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!panelRef.current?.contains(e.target as Node)) setIndustriesOn(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onClick);
    };
  }, [industriesOpen]);

  useEffect(() => () => {
    if (hoverClose.current) clearTimeout(hoverClose.current);
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-6">
      <nav aria-label="Main" className="mx-auto flex max-w-[1180px] items-start justify-between gap-3">
        <div ref={panelRef} className="relative" onPointerEnter={onPointerEnter} onPointerLeave={onPointerLeave}>
          <div className="glass flex items-center rounded-2xl py-1.5 pl-4 pr-1.5">
            <Link href="/" aria-label={`${site.name} home`} className="mr-3 text-[17px] font-extrabold italic tracking-[-0.04em]">
              {site.wordmark}<span className="text-brand">.</span>
            </Link>

            <div
              className={`hidden overflow-hidden transition-[grid-template-columns,opacity] duration-500 ease-[var(--ease-out-soft)] md:grid ${
                linksShown ? "grid-cols-[1fr] opacity-100" : "grid-cols-[0fr] opacity-0"
              }`}
              aria-hidden={!linksShown}
            >
              <ul className="flex min-w-0 items-center gap-0.5 whitespace-nowrap text-[13px]">
                {items.map((item) =>
                  item.href === INDUSTRIES_HREF && industries.length > 0 ? (
                    <li key={item.href}>
                      <button
                        ref={industriesRef}
                        type="button"
                        tabIndex={linksShown ? 0 : -1}
                        aria-expanded={industriesOpen}
                        aria-controls="industries-panel"
                        aria-current={current(item.href)}
                        onClick={() => setIndustries(!industriesOpen)}
                        onPointerEnter={(e) => e.pointerType === "mouse" && setIndustries(true)}
                        className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-ink/80 transition-colors hover:bg-black/5 hover:text-ink aria-[current=page]:bg-black/5 aria-[current=page]:text-ink aria-expanded:bg-black/5 aria-expanded:text-ink"
                      >
                        <Roll label={item.label} />
                        <svg width="8" height="5" viewBox="0 0 8 5" aria-hidden="true" className={`transition-transform duration-300 ${industriesOpen ? "rotate-180" : ""}`}>
                          <path d="M1 1l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </li>
                  ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      tabIndex={linksShown ? 0 : -1}
                      aria-current={current(item.href)}
                      className="block rounded-lg px-2.5 py-1.5 text-ink/80 transition-colors hover:bg-black/5 hover:text-ink aria-[current=page]:bg-black/5 aria-[current=page]:text-ink"
                    >
                      <Roll label={item.label} />
                    </Link>
                  </li>
                  ),
                )}
              </ul>
            </div>

            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="nav-panel"
              onClick={() => setOpen(!open)}
              className={`grid h-8 w-8 place-items-center rounded-lg transition-colors hover:bg-black/5 ${
                scrolled ? "md:grid" : "md:hidden"
              }`}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <svg width="4" height="14" viewBox="0 0 4 14" aria-hidden="true">
                {[2, 7, 12].map((cy) => (
                  <circle key={cy} cx="2" cy={cy} r="1.5" fill="currentColor" />
                ))}
              </svg>
            </button>
          </div>

          {/* Wide screens: industries panel */}
          {industries.length > 0 && (
            <div
              id="industries-panel"
              hidden={!industriesOpen}
              className="glass absolute left-0 top-[calc(100%+8px)] hidden w-[min(92vw,760px)] rounded-2xl p-3 md:block"
            >
              <ul className="grid gap-1 lg:grid-cols-3">
                {industries.map((ind) => (
                  <li key={ind.slug} className="rounded-xl p-3">
                    <Link
                      href={`${INDUSTRIES_HREF}/${ind.slug}`}
                      onClick={() => setIndustries(false)}
                      className="block rounded-lg text-[15px] font-semibold tracking-tight transition-colors hover:text-brand"
                    >
                      {ind.name}
                    </Link>
                    <p className="mt-1 text-[13px] leading-snug text-muted">{ind.summary}</p>
                    <ul className="mt-3 flex flex-col gap-0.5">
                      {ind.solutions.map((sol) => (
                        <li key={sol.id}>
                          <Link
                            href={`${INDUSTRIES_HREF}/${ind.slug}#${sol.id}`}
                            onClick={() => setIndustries(false)}
                            className="-mx-2 block rounded-lg px-2 py-1 text-[13px] text-ink/75 transition-colors hover:bg-black/5 hover:text-ink"
                          >
                            {sol.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
              <div className="mt-1 border-t border-line px-3 pt-3 pb-1 text-right">
                <Link href={INDUSTRIES_HREF} onClick={() => setIndustries(false)} className="text-[13px] text-ink/70 transition-colors hover:text-ink">
                  Browse all industries <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          )}

          {/* Small screens: dropdown panel */}
          <div
            id="nav-panel"
            hidden={!open}
            className="glass absolute left-0 top-[calc(100%+8px)] w-[min(86vw,340px)] rounded-2xl p-2 md:hidden"
          >
            <ul>
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current(item.href)}
                    onClick={() => setOpenOn(null)}
                    className="block rounded-xl px-3 py-3 transition-colors hover:bg-black/5 aria-[current=page]:bg-black/5"
                  >
                    <span className="block text-lg font-semibold tracking-tight">{item.label}</span>
                    <span className="block text-sm text-muted">{item.note}</span>
                  </Link>
                </li>
              ))}
            </ul>
            {site.socials.length > 0 && (
              <div className="mt-2 flex gap-2 border-t border-line px-1 pt-3">
                {site.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener" className="rounded-lg px-2 py-1.5 text-sm text-muted hover:text-ink">
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="glass flex items-center gap-1 rounded-2xl p-1.5">
          <Link href="/contact#brief" className="hidden rounded-lg px-3 py-1.5 text-[13px] text-ink/80 transition-colors hover:bg-black/5 hover:text-ink sm:block">
            <Roll label="Start a project" />
          </Link>
          {bookExternal ? (
            <a href={bookHref} target="_blank" rel="noopener" className="btn-3d rounded-[10px] px-3.5 py-1.5 text-[13px] font-medium">
              <Roll label="Book a call" />
            </a>
          ) : (
            <Link href={bookHref} className="btn-3d rounded-[10px] px-3.5 py-1.5 text-[13px] font-medium">
              <Roll label="Book a call" />
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}

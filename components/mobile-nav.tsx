"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Facebook, Menu, Phone, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type MobileNavProps = {
  facebookHref: string;
  phoneHref: string;
};

const links = [
  { href: "#top", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#pricing", label: "Pricing" },
  { href: "#about", label: "Our Shop" },
  { href: "#visit", label: "Location" },
];

export function MobileNav({ facebookHref, phoneHref }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("pointerdown", closeOnOutsideClick);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative flex items-center gap-2 lg:hidden">
      <a
        href={phoneHref}
        aria-label="Call NTA Lavamos Laundry Shop"
        className={cn(buttonVariants({ variant: "default", size: "sm" }), "px-3.5")}
      >
        <Phone size={14} aria-hidden="true" />
        <span>Call</span>
      </a>

      <button
        type="button"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation-panel"
        onClick={() => setOpen((value) => !value)}
        className={cn(buttonVariants({ variant: "outline", size: "icon" }), "border-slate-300 bg-white text-brand-deep")}
      >
        {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
      </button>

      {open && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="fixed inset-x-0 bottom-0 top-[76px] z-40 bg-brand-deep/20 backdrop-blur-[2px]"
          />
          <div
            id="mobile-navigation-panel"
            className="absolute right-0 top-[calc(100%+0.75rem)] z-50 w-[min(19.5rem,calc(100vw-2rem))] rounded-3xl border border-border bg-white p-3.5 shadow-soft"
          >
            <nav aria-label="Mobile navigation" className="grid gap-1">
              {links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center rounded-2xl px-3.5 text-sm font-semibold text-brand-deep transition hover:bg-brand-blue-soft hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-2.5 grid gap-2 border-t border-border pt-2.5">
              <a
                href={facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center justify-between rounded-2xl px-3.5 text-sm font-semibold text-brand-deep transition hover:bg-brand-blue-soft hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="inline-flex items-center gap-2">
                  <Facebook size={16} aria-hidden="true" className="text-primary" />
                  Visit Facebook page
                </span>
                <ArrowUpRight size={14} aria-hidden="true" className="text-muted-foreground" />
              </a>
              <a
                href={phoneHref}
                onClick={() => setOpen(false)}
                className={cn(buttonVariants({ variant: "default", size: "default" }), "w-full")}
              >
                Call the Shop
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

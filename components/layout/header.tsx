"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { company, services } from "@/lib/content";
import { ButtonLink } from "@/components/ui/button";

const nav = [
  ["About", "/about"],
  ["Journey", "/journey"],
  ["Services", "/services"],
  ["Portfolio", "/portfolio"],
  ["Blog", "/blog"],
  ["Contact", "/contact"]
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/85 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="text-base font-bold tracking-normal text-ink">{company.name}</Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-full px-3 py-2 text-sm font-medium text-slate-700 hover:bg-cloud hover:text-ink">{label}</Link>
          ))}
          <div className="group relative">
            <button className="rounded-full px-3 py-2 text-sm font-medium text-slate-700 hover:bg-cloud">Solutions</button>
            <div className="invisible absolute right-0 top-10 w-72 rounded-2xl border border-line bg-white p-3 opacity-0 shadow-soft transition group-hover:visible group-hover:opacity-100">
              {services.map((service) => (
                <Link key={service.slug} href={`/services/${service.slug}`} className="block rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-cloud hover:text-azure-700">{service.title}</Link>
              ))}
            </div>
          </div>
        </nav>
        <div className="flex items-center gap-2">
          <ButtonLink href="/contact?intent=consultation" className="hidden sm:inline-flex">Book consultation</ButtonLink>
          <button
            className="inline-flex size-10 items-center justify-center rounded-full border border-line lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open ? (
        <div className="border-t border-line bg-white lg:hidden">
          <nav className="container grid gap-1 py-4" aria-label="Mobile navigation">
            {nav.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-sm font-medium text-slate-700 hover:bg-cloud">{label}</Link>
            ))}
            <div className="my-2 h-px bg-line" />
            {services.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-sm font-medium text-slate-700 hover:bg-cloud">{service.title}</Link>
            ))}
            <ButtonLink href="/contact?intent=consultation" className="mt-3">Book consultation</ButtonLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

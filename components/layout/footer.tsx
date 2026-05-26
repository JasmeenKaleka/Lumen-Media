import Link from "next/link";
import { company, services } from "@/lib/content";

const legal = [
  ["Privacy", "/privacy-policy"],
  ["Terms", "/terms-and-conditions"],
  ["Disclaimer", "/disclaimer"],
  ["Cookies", "/cookies"]
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink text-white">
      <div className="container grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="text-xl font-semibold">{company.name}</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">{company.tagline}</p>
        </div>
        <div>
          <p className="font-semibold">Services</p>
          <div className="mt-4 grid gap-2">
            {services.map((service) => (
              <Link className="text-sm text-slate-300 hover:text-white" key={service.slug} href={`/services/${service.slug}`}>{service.title}</Link>
            ))}
          </div>
        </div>
        <div>
          <p className="font-semibold">Company</p>
          <div className="mt-4 grid gap-2">
            {[["About", "/about"], ["Help", "/help"], ["Contact", "/contact"], ...legal].map(([label, href]) => (
              <Link className="text-sm text-slate-300 hover:text-white" href={href} key={href}>{label}</Link>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {Object.entries(company.links).map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400 hover:text-white">{label}</a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="container text-sm text-slate-400">Copyright {new Date().getFullYear()} {company.name}. All rights reserved.</div>
      </div>
    </footer>
  );
}

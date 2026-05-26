import { cn } from "@/lib/utils";

export function Section({ className, children, id }: { className?: string; children: React.ReactNode; id?: string }) {
  return <section id={id} className={cn("py-20 sm:py-24", className)}>{children}</section>;
}

export function SectionHeader({
  eyebrow,
  title,
  text,
  inverse = false
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  inverse?: boolean;
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {eyebrow ? <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-azure-600">{eyebrow}</p> : null}
      <h2 className={cn("text-3xl font-semibold tracking-normal sm:text-5xl", inverse ? "text-white" : "text-ink")}>{title}</h2>
      {text ? <p className={cn("mt-5 text-lg leading-8", inverse ? "text-slate-300" : "text-slate-600")}>{text}</p> : null}
    </div>
  );
}

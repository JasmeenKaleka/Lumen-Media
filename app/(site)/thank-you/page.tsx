import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Thank You",
  description: "Thank you for contacting The Lumen Media.",
  path: "/thank-you"
});

export default function ThankYouPage() {
  return (
    <section className="grid min-h-[calc(100vh-4rem)] place-items-center bg-ink px-4 py-20 text-white">
      <div className="max-w-xl text-center">
        <CheckCircle2 className="mx-auto text-azure-300" size={52} />
        <h1 className="mt-6 text-5xl font-semibold">Thank you.</h1>
        <p className="mt-5 text-lg leading-8 text-slate-300">
          Your message has been received. The next step is a quick review of your goals, channels, and best-fit service path.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <ButtonLink href="/">Go home</ButtonLink>
          <ButtonLink href="/blog" variant="secondary" className="border-white/20 bg-transparent text-white hover:bg-white hover:text-ink">Read guides</ButtonLink>
        </div>
      </div>
    </section>
  );
}

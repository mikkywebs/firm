import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import { org } from "@/lib/content";
import { getPublishedFaqs } from "@/lib/faq-data";
import { isAdminAuthenticated } from "@/lib/supabase/is-admin";
import EditLink from "@/components/admin/EditLink";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: `FAQ — ${org.shortName}`,
};

export default async function FaqPage() {
  const faqs = await getPublishedFaqs();
  const isAdmin = await isAdminAuthenticated();

  return (
    <>
      <section className="bg-plum-deep py-16 text-center text-ivory">
        <h1 className="font-display text-3xl sm:text-4xl">
          Frequently Asked Questions
        </h1>
        <div className="gold-rule mx-auto mt-4 w-40" />
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        {isAdmin && (
          <div className="mb-6 flex justify-end">
            <EditLink href="/admin/faq" label="Manage FAQs" />
          </div>
        )}

        {faqs.length === 0 ? (
          <p className="text-center text-sm text-ink/60">
            Questions and answers will appear here soon.
          </p>
        ) : (
          <div className="divide-y divide-gold/20 border-y border-gold/20">
            {faqs.map((faq, i) => (
              <Reveal key={faq.id} delay={Math.min(i * 0.04, 0.3)}>
                <details className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                    <span className="font-display text-lg text-ink">{faq.question}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-burgundy transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="prose-firm mt-3 text-ink/70">
                    <p>{faq.answer}</p>
                    {faq.link_url && (
                      <Link
                        href={faq.link_url}
                        className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-burgundy hover:text-plum"
                      >
                        {faq.link_label || "Learn more"}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
